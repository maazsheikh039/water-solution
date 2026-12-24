import { Router } from 'express';
import mongoose from 'mongoose';
import {
  isAdminPasswordConfigured,
  createAdminToken,
  verifyAdminPassword,
  requireAdmin,
} from '../middleware/adminAuth.js';
import { Complaint } from '../models/Complaint.js';
import { buildStreetOverview } from '../utils/streetStatus.js';

const router = Router();

// Lightweight in-memory brute-force guard for admin login
const failedAttempts = new Map();
const MAX_FAILS = 10;
const WINDOW_MS = 5 * 60 * 1000;

function checkRateLimit(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    failedAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILS;
}

function recordFailure(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

router.post('/login', (req, res) => {
  if (!isAdminPasswordConfigured()) {
    return res.status(503).json({
      code: 'ADMIN_NOT_CONFIGURED',
      error: 'Admin password is not configured in server/.env.',
    });
  }

  const ip = req.ip || 'unknown';
  if (checkRateLimit(ip)) {
    return res.status(429).json({
      code: 'TOO_MANY_ATTEMPTS',
      error: 'Too many failed login attempts. Please wait a few minutes.',
    });
  }

  const { password } = req.body ?? {};
  if (!verifyAdminPassword(password)) {
    recordFailure(ip);
    return res.status(401).json({
      code: 'INVALID_PASSWORD',
      error: 'Incorrect admin password.',
    });
  }

  failedAttempts.delete(ip);
  const token = createAdminToken();
  return res.json({ token, expiresInHours: 12 });
});

router.get('/session', requireAdmin, (_req, res) => {
  return res.json({ ok: true });
});

// Admin complaints list: newest on top, includes house & gali numbers
router.get('/complaints', requireAdmin, async (_req, res, next) => {
  try {
    const complaints = await Complaint.find({})
      .sort({ createdAt: -1 })
      .lean();

    const summary = {
      total: complaints.length,
      pending: 0,
      inProgress: 0,
      completed: 0,
    };

    const items = complaints.map((c) => {
      if (c.status === 'Pending') summary.pending += 1;
      else if (c.status === 'In Progress') summary.inProgress += 1;
      else if (c.status === 'Completed') summary.completed += 1;

      return {
        id: c._id,
        complaintCode: c.complaintCode,
        language: c.language,
        problemType: c.problemType,
        areaId: c.areaId,
        areaNameEn: c.areaNameEn,
        areaNameUr: c.areaNameUr,
        streetNumber: c.streetNumber,
        galiNumber: c.galiNumber,
        houseNumber: c.houseNumber,
        details: c.details || '',
        status: c.status,
        teamName: c.teamName || '',
        citizenConfirmedSolved: c.citizenConfirmedSolved ?? null,
        citizenFeedbackAt: c.citizenFeedbackAt || null,
        createdAt: c.createdAt,
        inProgressAt: c.inProgressAt || null,
        completedAt: c.completedAt || null,
        reopenedAt: c.reopenedAt || null,
        updatedAt: c.updatedAt,
        statusHistory: (c.statusHistory || []).map((h) => ({
          status: h.status,
          at: h.at,
          teamName: h.teamName || '',
          note: h.note || '',
          actor: h.actor || 'system',
        })),
      };
    });

    return res.json({
      serverTime: new Date().toISOString(),
      summary,
      complaints: items,
    });
  } catch (err) {
    next(err);
  }
});

// Strict status transitions: Pending -> In Progress (teamName) -> Completed
router.patch('/complaints/:id/status', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        code: 'INVALID_ID',
        error: 'Invalid complaint ID.',
      });
    }

    const { status, teamName = '', note = '' } = req.body ?? {};
    if (status !== 'In Progress' && status !== 'Completed') {
      return res.status(400).json({
        code: 'INVALID_STATUS',
        error: 'Admin can move a complaint to "In Progress" or "Completed".',
      });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({
        code: 'COMPLAINT_NOT_FOUND',
        error: 'Complaint not found.',
      });
    }

    const now = new Date();
    const cleanNote = String(note ?? '').trim().slice(0, 200);

    if (status === 'In Progress') {
      if (complaint.status !== 'Pending') {
        return res.status(400).json({
          code: 'INVALID_TRANSITION',
          error: 'Only Pending complaints can be moved to In Progress.',
        });
      }

      const cleanTeam = String(teamName ?? '').trim();
      if (!cleanTeam) {
        return res.status(400).json({
          code: 'TEAM_NAME_REQUIRED',
          error: 'Please enter the team name before starting work.',
        });
      }
      if (cleanTeam.length > 80) {
        return res.status(400).json({
          code: 'TEAM_NAME_TOO_LONG',
          error: 'Team name must be 80 characters or fewer.',
        });
      }

      complaint.status = 'In Progress';
      complaint.teamName = cleanTeam;
      complaint.inProgressAt = now;
      complaint.statusHistory.push({
        status: 'In Progress',
        at: now,
        teamName: cleanTeam,
        note: cleanNote || `Assigned to ${cleanTeam}`,
        actor: 'admin',
      });
    } else if (status === 'Completed') {
      if (complaint.status !== 'In Progress') {
        return res.status(400).json({
          code: 'INVALID_TRANSITION',
          error: 'Complaint must be In Progress before marking Completed.',
        });
      }

      complaint.status = 'Completed';
      complaint.completedAt = now;
      complaint.citizenConfirmedSolved = null;
      complaint.citizenFeedbackAt = null;
      complaint.statusHistory.push({
        status: 'Completed',
        at: now,
        teamName: complaint.teamName || '',
        note: cleanNote || 'Marked completed by admin',
        actor: 'admin',
      });
    }

    await complaint.save();

    return res.json({
      complaint: {
        id: complaint._id,
        complaintCode: complaint.complaintCode,
        language: complaint.language,
        problemType: complaint.problemType,
        areaId: complaint.areaId,
        areaNameEn: complaint.areaNameEn,
        areaNameUr: complaint.areaNameUr,
        streetNumber: complaint.streetNumber,
        galiNumber: complaint.galiNumber,
        houseNumber: complaint.houseNumber,
        details: complaint.details || '',
        status: complaint.status,
        teamName: complaint.teamName || '',
        citizenConfirmedSolved: complaint.citizenConfirmedSolved ?? null,
        citizenFeedbackAt: complaint.citizenFeedbackAt || null,
        createdAt: complaint.createdAt,
        inProgressAt: complaint.inProgressAt || null,
        completedAt: complaint.completedAt || null,
        reopenedAt: complaint.reopenedAt || null,
        updatedAt: complaint.updatedAt,
        statusHistory: complaint.statusHistory,
      },
    });
  } catch (err) {
    next(err);
  }
});

// Admin street view (WITH house & gali numbers)
router.get('/streets', requireAdmin, async (_req, res, next) => {
  try {
    const areas = await buildStreetOverview({ includeHouseDetails: true });
    return res.json({
      serverTime: new Date().toISOString(),
      areas,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

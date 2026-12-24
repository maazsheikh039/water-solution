import { Router } from 'express';
import mongoose from 'mongoose';
import { Area } from '../models/Area.js';
import {
  Complaint,
  LANGUAGES,
  OPEN_STATUSES,
  PROBLEM_TYPES,
} from '../models/Complaint.js';
import { generateUniqueComplaintCode } from '../utils/complaintCode.js';
import {
  buildAddressKey,
  normalizeAddressPart,
  toAsciiDigits,
} from '../utils/normalize.js';

const router = Router();

// Strictly exclude houseNumber, galiNumber, and addressKey from public tracking responses.
function toPublicComplaint(complaint) {
  return {
    complaintCode: complaint.complaintCode,
    language: complaint.language,
    problemType: complaint.problemType,
    areaNameEn: complaint.areaNameEn,
    areaNameUr: complaint.areaNameUr,
    streetNumber: complaint.streetNumber,
    details: complaint.details || '',
    status: complaint.status,
    teamName: complaint.teamName || '',
    createdAt: complaint.createdAt,
    inProgressAt: complaint.inProgressAt || null,
    completedAt: complaint.completedAt || null,
    reopenedAt: complaint.reopenedAt || null,
    citizenConfirmedSolved: complaint.citizenConfirmedSolved ?? null,
    citizenFeedbackAt: complaint.citizenFeedbackAt || null,
    canConfirmSolved:
      complaint.status === 'Completed' && complaint.citizenConfirmedSolved !== true,
    statusHistory: (complaint.statusHistory || []).map((h) => ({
      status: h.status,
      at: h.at,
      teamName: h.teamName || '',
      note: h.note || '',
      actor: h.actor || 'system',
    })),
  };
}

// Step 1: Create complaint (preserved contract)
router.post('/', async (req, res, next) => {
  try {
    const {
      language = 'en',
      problemType,
      areaId,
      streetNumber,
      galiNumber,
      houseNumber,
      details = '',
    } = req.body ?? {};

    if (!LANGUAGES.includes(language)) {
      return res.status(400).json({
        code: 'INVALID_LANGUAGE',
        error: 'Language must be "en" or "ur".',
      });
    }

    if (!PROBLEM_TYPES.includes(problemType)) {
      return res.status(400).json({
        code: 'INVALID_PROBLEM_TYPE',
        error: 'Please select a valid water problem.',
      });
    }

    if (!areaId || !mongoose.isValidObjectId(areaId)) {
      return res.status(400).json({
        code: 'INVALID_AREA',
        error: 'Please select a valid area.',
      });
    }

    const cleanStreet = String(streetNumber ?? '').trim();
    const cleanGali = String(galiNumber ?? '').trim();
    const cleanHouse = String(houseNumber ?? '').trim();
    const cleanDetails = String(details ?? '').trim();

    if (!cleanStreet || !cleanGali || !cleanHouse) {
      return res.status(400).json({
        code: 'MISSING_ADDRESS',
        error: 'Street number, gali number, and house number are required.',
      });
    }

    if (cleanGali.length > 40 || cleanHouse.length > 40) {
      return res.status(400).json({
        code: 'ADDRESS_TOO_LONG',
        error: 'Gali number and house number must be 40 characters or fewer.',
      });
    }

    if (cleanDetails.length > 500) {
      return res.status(400).json({
        code: 'DETAILS_TOO_LONG',
        error: 'Optional details must be 500 characters or fewer.',
      });
    }

    if (
      !normalizeAddressPart(cleanGali) ||
      !normalizeAddressPart(cleanHouse)
    ) {
      return res.status(400).json({
        code: 'INVALID_ADDRESS',
        error: 'Please enter valid gali and house numbers.',
      });
    }

    const area = await Area.findById(areaId).lean();
    if (!area) {
      return res.status(400).json({
        code: 'AREA_NOT_FOUND',
        error: 'Selected area was not found.',
      });
    }

    const validStreet = area.streets.find((s) => s.number === cleanStreet);
    if (!validStreet) {
      return res.status(400).json({
        code: 'INVALID_STREET',
        error: 'Please select one of the listed streets for this area.',
      });
    }

    const addressKey = buildAddressKey(
      area._id,
      validStreet.number,
      cleanGali,
      cleanHouse
    );

    const existingOpen = await Complaint.findOne({
      addressKey,
      problemType,
      status: { $in: OPEN_STATUSES },
    })
      .select('complaintCode status createdAt')
      .lean();

    if (existingOpen) {
      return res.status(409).json({
        code: 'DUPLICATE_OPEN_COMPLAINT',
        error:
          'An open complaint already exists for this house and problem type.',
        existingComplaintCode: existingOpen.complaintCode,
        existingStatus: existingOpen.status,
      });
    }

    const now = new Date();

    // Retry only if a rare 4-digit complaintCode collision happens under concurrency.
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const complaintCode = await generateUniqueComplaintCode();
      try {
        const complaint = await Complaint.create({
          complaintCode,
          language,
          problemType,
          areaId: area._id,
          areaNameEn: area.nameEn,
          areaNameUr: area.nameUr,
          streetNumber: validStreet.number,
          galiNumber: cleanGali,
          houseNumber: cleanHouse,
          addressKey,
          details: cleanDetails,
          status: 'Pending',
          statusHistory: [
            {
              status: 'Pending',
              at: now,
              actor: 'citizen',
              note: 'Complaint submitted',
            },
          ],
        });

        return res.status(201).json({
          complaint: {
            id: complaint._id,
            complaintCode: complaint.complaintCode,
            language: complaint.language,
            problemType: complaint.problemType,
            areaId: complaint.areaId,
            areaNameEn: complaint.areaNameEn,
            areaNameUr: complaint.areaNameUr,
            streetNumber: complaint.streetNumber,
            details: complaint.details,
            status: complaint.status,
            createdAt: complaint.createdAt,
          },
        });
      } catch (err) {
        if (err?.code === 11000) {
          const isCodeCollision = Boolean(err.keyPattern?.complaintCode);
          if (isCodeCollision && attempt < 4) {
            continue;
          }
          const dup = await Complaint.findOne({
            addressKey,
            problemType,
            status: { $in: OPEN_STATUSES },
          })
            .select('complaintCode status')
            .lean();
          return res.status(409).json({
            code: 'DUPLICATE_OPEN_COMPLAINT',
            error:
              'An open complaint already exists for this house and problem type.',
            existingComplaintCode: dup?.complaintCode ?? null,
            existingStatus: dup?.status ?? 'Pending',
          });
        }
        throw err;
      }
    }

    return res.status(503).json({
      code: 'CODE_GENERATION_FAILED',
      error: 'Unable to assign a complaint number right now. Please try again.',
    });
  } catch (err) {
    next(err);
  }
});

// Step 2: Public complaint tracking by 4-digit code (NO house/gali numbers)
router.get('/track/:code', async (req, res, next) => {
  try {
    const code = toAsciiDigits(req.params.code).trim();
    if (!/^\d{4}$/.test(code)) {
      return res.status(400).json({
        code: 'INVALID_CODE',
        error: 'Please enter a valid 4-digit complaint number.',
      });
    }

    const complaint = await Complaint.findOne({ complaintCode: code }).lean();
    if (!complaint) {
      return res.status(404).json({
        code: 'COMPLAINT_NOT_FOUND',
        error: 'No complaint found with that 4-digit number.',
      });
    }

    return res.json({ complaint: toPublicComplaint(complaint) });
  } catch (err) {
    next(err);
  }
});

// Step 2: Citizen answers "Solved: Yes / No" on a Completed complaint
router.post('/track/:code/feedback', async (req, res, next) => {
  try {
    const code = toAsciiDigits(req.params.code).trim();
    if (!/^\d{4}$/.test(code)) {
      return res.status(400).json({
        code: 'INVALID_CODE',
        error: 'Please enter a valid 4-digit complaint number.',
      });
    }

    const { solved } = req.body ?? {};
    if (typeof solved !== 'boolean') {
      return res.status(400).json({
        code: 'INVALID_FEEDBACK',
        error: 'Please answer yes or no.',
      });
    }

    const complaint = await Complaint.findOne({ complaintCode: code });
    if (!complaint) {
      return res.status(404).json({
        code: 'COMPLAINT_NOT_FOUND',
        error: 'No complaint found with that 4-digit number.',
      });
    }

    if (complaint.status !== 'Completed') {
      return res.status(400).json({
        code: 'NOT_COMPLETED',
        error: 'You can confirm whether a complaint is solved only after it is Completed.',
      });
    }

    const now = new Date();

    if (solved) {
      complaint.citizenConfirmedSolved = true;
      complaint.citizenFeedbackAt = now;
      complaint.statusHistory.push({
        status: 'Completed',
        at: now,
        actor: 'citizen',
        note: 'Confirmed solved by citizen',
      });
    } else {
      // Check duplicate open constraint before reopening
      const conflict = await Complaint.findOne({
        _id: { $ne: complaint._id },
        addressKey: complaint.addressKey,
        problemType: complaint.problemType,
        status: { $in: OPEN_STATUSES },
      })
        .select('complaintCode')
        .lean();

      if (conflict) {
        return res.status(409).json({
          code: 'DUPLICATE_OPEN_COMPLAINT',
          error:
            'Another open complaint already exists for this house and problem type.',
          existingComplaintCode: conflict.complaintCode,
        });
      }

      complaint.status = 'Pending';
      complaint.completedAt = null;
      complaint.reopenedAt = now;
      complaint.citizenConfirmedSolved = false;
      complaint.citizenFeedbackAt = now;
      complaint.statusHistory.push({
        status: 'Pending',
        at: now,
        actor: 'citizen',
        note: 'Marked not solved — reopened by citizen',
      });
    }

    try {
      await complaint.save();
    } catch (err) {
      if (err?.code === 11000) {
        return res.status(409).json({
          code: 'DUPLICATE_OPEN_COMPLAINT',
          error:
            'Another open complaint already exists for this house and problem type.',
        });
      }
      throw err;
    }

    return res.json({ complaint: toPublicComplaint(complaint) });
  } catch (err) {
    next(err);
  }
});

export default router;

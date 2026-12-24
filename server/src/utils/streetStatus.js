import crypto from 'node:crypto';
import { Area } from '../models/Area.js';
import { Complaint, OPEN_STATUSES } from '../models/Complaint.js';
import { WaterReport } from '../models/WaterReport.js';

function anonSortKey(addressKey) {
  return crypto.createHash('sha256').update(addressKey).digest('hex');
}

export async function buildStreetOverview({ areaId = null, includeHouseDetails = false } = {}) {
  const areaQuery = areaId ? { _id: areaId } : {};
  const areas = await Area.find(areaQuery, 'slug nameEn nameUr streets')
    .sort({ nameEn: 1 })
    .lean();

  if (areas.length === 0) {
    return [];
  }

  const areaIds = areas.map((a) => a._id);

  const [complaints, waterReports] = await Promise.all([
    Complaint.find(
      { areaId: { $in: areaIds } },
      'areaId streetNumber galiNumber houseNumber addressKey problemType status teamName citizenConfirmedSolved createdAt updatedAt inProgressAt completedAt'
    )
      .sort({ createdAt: -1 })
      .lean(),
    WaterReport.find(
      { areaId: { $in: areaIds } },
      'areaId streetNumber galiNumber houseNumber addressKey hasWater reportedAt updatedAt'
    ).lean(),
  ]);

  // Index by areaId:streetNumber -> addressKey
  const housesByStreet = new Map();

  function getOrCreateHouse(key, seed) {
    const streetKey = `${String(seed.areaId)}:${seed.streetNumber}`;
    if (!housesByStreet.has(streetKey)) {
      housesByStreet.set(streetKey, new Map());
    }
    const streetMap = housesByStreet.get(streetKey);
    if (!streetMap.has(key)) {
      streetMap.set(key, {
        addressKey: key,
        galiNumber: seed.galiNumber,
        houseNumber: seed.houseNumber,
        waterReport: null,
        openComplaints: [],
        latestCompletedConfirmed: false,
        lastReportedAt: null,
      });
    }
    return streetMap.get(key);
  }

  for (const report of waterReports) {
    const entry = getOrCreateHouse(report.addressKey, report);
    entry.waterReport = report;
    if (!entry.lastReportedAt || report.reportedAt > entry.lastReportedAt) {
      entry.lastReportedAt = report.reportedAt;
    }
  }

  for (const c of complaints) {
    const isOpen = OPEN_STATUSES.includes(c.status);
    const isConfirmedCompleted =
      c.status === 'Completed' && c.citizenConfirmedSolved === true;

    if (!isOpen && !isConfirmedCompleted) continue;

    const entry = getOrCreateHouse(c.addressKey, c);
    if (isOpen) {
      entry.openComplaints.push(c);
    } else if (isConfirmedCompleted) {
      entry.latestCompletedConfirmed = true;
    }
    const ts = c.updatedAt || c.createdAt;
    if (!entry.lastReportedAt || ts > entry.lastReportedAt) {
      entry.lastReportedAt = ts;
    }
  }

  return areas.map((area) => ({
    _id: area._id,
    slug: area.slug,
    nameEn: area.nameEn,
    nameUr: area.nameUr,
    streets: area.streets.map((street) => {
      const streetKey = `${String(area._id)}:${street.number}`;
      const streetMap = housesByStreet.get(streetKey) || new Map();

      const rawHouses = [];
      for (const entry of streetMap.values()) {
        const inProgressComplaint = entry.openComplaints.find(
          (c) => c.status === 'In Progress'
        );
        const hasInProgress = Boolean(inProgressComplaint);
        const hasPending = entry.openComplaints.some(
          (c) => c.status === 'Pending'
        );
        const latestComplaint =
          inProgressComplaint || entry.openComplaints[0] || null;
        const latestComplaintAt = latestComplaint
          ? latestComplaint.inProgressAt || latestComplaint.createdAt
          : null;

        const reportIsNewer =
          Boolean(entry.waterReport) &&
          (!latestComplaintAt ||
            new Date(entry.waterReport.reportedAt) >= new Date(latestComplaintAt));

        let color = 'green';
        let hasWater = true;

        if (entry.waterReport && reportIsNewer) {
          hasWater = Boolean(entry.waterReport.hasWater);
          if (hasInProgress) {
            color = 'yellow';
          } else if (hasPending && !hasWater) {
            color = 'red';
          } else if (!hasWater) {
            color = 'red';
          } else {
            color = 'green';
          }
        } else if (hasInProgress) {
          color = 'yellow';
          hasWater = false;
        } else if (hasPending) {
          color = 'red';
          hasWater = false;
        } else if (entry.waterReport) {
          hasWater = Boolean(entry.waterReport.hasWater);
          color = hasWater ? 'green' : 'red';
        } else if (entry.latestCompletedConfirmed) {
          hasWater = true;
          color = 'green';
        }

        // Count toward "possible local line issue" only when the house reported
        // water availability OR has an open water complaint.
        const countsAsReported =
          Boolean(entry.waterReport) || entry.openComplaints.length > 0;

        rawHouses.push({
          ...entry,
          color,
          hasWater,
          countsAsReported,
          latestComplaint,
        });
      }

      if (includeHouseDetails) {
        rawHouses.sort((a, b) => {
          const galiCmp = String(a.galiNumber).localeCompare(
            String(b.galiNumber),
            undefined,
            { numeric: true }
          );
          if (galiCmp !== 0) return galiCmp;
          return String(a.houseNumber).localeCompare(
            String(b.houseNumber),
            undefined,
            { numeric: true }
          );
        });
      } else {
        // Order deterministically by hash so public view order never leaks house numbers.
        rawHouses.sort((a, b) =>
          anonSortKey(a.addressKey).localeCompare(anonSortKey(b.addressKey))
        );
      }

      const greenCount = rawHouses.filter((h) => h.color === 'green').length;
      const yellowCount = rawHouses.filter((h) => h.color === 'yellow').length;
      const redCount = rawHouses.filter((h) => h.color === 'red').length;

      const reportedHouses = rawHouses.filter((h) => h.countsAsReported);
      const totalReported = reportedHouses.length;
      const withWater = reportedHouses.filter((h) => h.hasWater).length;
      const withoutWater = reportedHouses.filter((h) => !h.hasWater).length;
      const possibleLocalLineIssue =
        totalReported >= 3 && withWater >= 1 && withoutWater >= 1;

      const houses = rawHouses.map((h, idx) => {
        if (includeHouseDetails) {
          return {
            houseNumber: h.houseNumber,
            galiNumber: h.galiNumber,
            color: h.color,
            hasWater: h.hasWater,
            openComplaintsCount: h.openComplaints.length,
            openProblems: h.openComplaints.map((c) => c.problemType),
            latestComplaintStatus: h.latestComplaint?.status || null,
            teamName: h.latestComplaint?.teamName || '',
            waterReported: Boolean(h.waterReport),
            waterReportedHasWater: h.waterReport ? h.waterReport.hasWater : null,
            lastReportedAt: h.lastReportedAt,
          };
        }
        // Public response: strictly anonymous — NO houseNumber, galiNumber, or addressKey.
        return {
          boxId: `H-${idx + 1}`,
          color: h.color,
          hasWater: h.hasWater,
        };
      });

      return {
        number: street.number,
        labelEn: street.labelEn,
        labelUr: street.labelUr,
        summary: {
          totalHouses: rawHouses.length,
          totalReported,
          withWater,
          withoutWater,
          greenCount,
          yellowCount,
          redCount,
          possibleLocalLineIssue,
        },
        houses,
      };
    }),
  }));
}

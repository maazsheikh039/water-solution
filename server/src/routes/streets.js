import { Router } from 'express';
import mongoose from 'mongoose';
import { Area } from '../models/Area.js';
import { WaterReport } from '../models/WaterReport.js';
import { buildAddressKey, normalizeAddressPart } from '../utils/normalize.js';
import { buildStreetOverview } from '../utils/streetStatus.js';

const router = Router();

// Public anonymous street view (NO house numbers or gali numbers exposed)
router.get('/public', async (req, res, next) => {
  try {
    const { areaId } = req.query;
    if (areaId && !mongoose.isValidObjectId(areaId)) {
      return res.status(400).json({
        code: 'INVALID_AREA',
        error: 'Invalid area ID.',
      });
    }

    const areas = await buildStreetOverview({
      areaId: areaId || null,
      includeHouseDetails: false,
    });
    return res.json({ areas });
  } catch (err) {
    next(err);
  }
});

// Citizen reports whether water is currently available at their house
router.post('/water-report', async (req, res, next) => {
  try {
    const { areaId, streetNumber, galiNumber, houseNumber, hasWater } =
      req.body ?? {};

    if (!areaId || !mongoose.isValidObjectId(areaId)) {
      return res.status(400).json({
        code: 'INVALID_AREA',
        error: 'Please select a valid area.',
      });
    }

    if (typeof hasWater !== 'boolean') {
      return res.status(400).json({
        code: 'INVALID_WATER_STATUS',
        error: 'Please indicate whether water is available.',
      });
    }

    const cleanStreet = String(streetNumber ?? '').trim();
    const cleanGali = String(galiNumber ?? '').trim();
    const cleanHouse = String(houseNumber ?? '').trim();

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

    const now = new Date();
    await WaterReport.findOneAndUpdate(
      { addressKey },
      {
        $set: {
          areaId: area._id,
          areaNameEn: area.nameEn,
          areaNameUr: area.nameUr,
          streetNumber: validStreet.number,
          galiNumber: cleanGali,
          houseNumber: cleanHouse,
          hasWater,
          reportedAt: now,
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const overview = await buildStreetOverview({
      areaId: area._id,
      includeHouseDetails: false,
    });
    const street =
      overview[0]?.streets.find((s) => s.number === validStreet.number) || null;

    return res.status(200).json({
      ok: true,
      hasWater,
      reportedAt: now,
      street,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

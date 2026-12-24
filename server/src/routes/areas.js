import { Router } from 'express';
import { Area } from '../models/Area.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const areas = await Area.find({}, 'slug nameEn nameUr streets')
      .sort({ nameEn: 1 })
      .lean();
    res.json({ areas });
  } catch (err) {
    next(err);
  }
});

export default router;

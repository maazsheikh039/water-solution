import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
import { connectDB } from './config/db.js';
import { Area } from './models/Area.js';
import { Complaint } from './models/Complaint.js';
import { WaterReport } from './models/WaterReport.js';

const DEMO_AREA = {
  slug: 'gulshan-block-4',
  nameEn: 'Gulshan-e-Iqbal, Block 4',
  nameUr: 'گلشن اقبال، بلاک 4',
  streets: [
    { number: '1', labelEn: 'Street 1', labelUr: 'اسٹریٹ 1' },
    { number: '2', labelEn: 'Street 2', labelUr: 'اسٹریٹ 2' },
    { number: '3', labelEn: 'Street 3', labelUr: 'اسٹریٹ 3' },
  ],
};

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  const area = await Area.findOneAndUpdate(
    { slug: DEMO_AREA.slug },
    { $set: DEMO_AREA },
    { upsert: true, new: true, runValidators: true }
  );

  // Ensure indexes (including the partial unique index and WaterReport unique addressKey) are created.
  await Promise.all([Complaint.init(), WaterReport.init()]);

  console.log(
    `Seeded area "${area.nameEn}" with ${area.streets.length} streets (id: ${area._id})`
  );
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});

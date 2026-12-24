import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import cors from 'cors';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
import express from 'express';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { Area } from './models/Area.js';
import { Complaint } from './models/Complaint.js';
import { WaterReport } from './models/WaterReport.js';
import areasRouter from './routes/areas.js';
import complaintsRouter from './routes/complaints.js';
import streetsRouter from './routes/streets.js';
import adminRouter from './routes/admin.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173';

app.use(
  cors({
    origin: CLIENT_ORIGIN.split(',').map((s) => s.trim()),
  })
);
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    ok: dbReady,
    db: dbReady ? 'connected' : 'disconnected',
  });
});

app.use('/api/areas', areasRouter);
app.use('/api/complaints', complaintsRouter);
app.use('/api/streets', streetsRouter);
app.use('/api/admin', adminRouter);

app.use((_req, res) => {
  res.status(404).json({ code: 'NOT_FOUND', error: 'Endpoint not found.' });
});

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ code: 'BAD_JSON', error: 'Invalid JSON body.' });
  }
  console.error('[api error]', err?.message || err);
  return res.status(500).json({
    code: 'SERVER_ERROR',
    error: 'Something went wrong. Please try again.',
  });
});

async function start() {
  await connectDB(process.env.MONGODB_URI);
  await Promise.all([Area.init(), Complaint.init(), WaterReport.init()]);
  app.listen(PORT, () => {
    console.log(`Paani Alert API listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});

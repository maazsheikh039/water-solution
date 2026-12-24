import crypto from 'node:crypto';
import { Complaint } from '../models/Complaint.js';

export async function generateUniqueComplaintCode(maxAttempts = 25) {
  for (let i = 0; i < maxAttempts; i += 1) {
    const code = String(crypto.randomInt(1000, 10000));
    const exists = await Complaint.exists({ complaintCode: code });
    if (!exists) {
      return code;
    }
  }
  throw new Error('Could not generate a unique 4-digit complaint number.');
}

const API_BASE = import.meta.env.VITE_API_URL || '';

export async function fetchAreas() {
  const res = await fetch(`${API_BASE}/api/areas`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load areas');
  }
  return data.areas || [];
}

export async function submitComplaint(payload) {
  const res = await fetch(`${API_BASE}/api/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.error || 'Failed to submit complaint');
    err.status = res.status;
    err.code = data.code || 'REQUEST_FAILED';
    err.existingComplaintCode = data.existingComplaintCode || null;
    throw err;
  }

  return data.complaint;
}

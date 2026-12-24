const API_BASE = import.meta.env.VITE_API_URL || '';

async function parseJson(res) {
  return res.json().catch(() => ({}));
}

function makeError(res, data, fallback) {
  const err = new Error(data.error || fallback);
  err.status = res.status;
  err.code = data.code || 'REQUEST_FAILED';
  err.existingComplaintCode = data.existingComplaintCode || null;
  return err;
}

export async function fetchAreas() {
  const res = await fetch(`${API_BASE}/api/areas`);
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to load areas');
  return data.areas || [];
}

export async function submitComplaint(payload) {
  const res = await fetch(`${API_BASE}/api/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to submit complaint');
  return data.complaint;
}

export async function trackComplaint(code) {
  const res = await fetch(
    `${API_BASE}/api/complaints/track/${encodeURIComponent(code)}`
  );
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Could not find complaint');
  return data.complaint;
}

export async function submitSolvedFeedback(code, solved) {
  const res = await fetch(
    `${API_BASE}/api/complaints/track/${encodeURIComponent(code)}/feedback`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ solved }),
    }
  );
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Could not save feedback');
  return data.complaint;
}

export async function fetchPublicStreets(areaId) {
  const query = areaId ? `?areaId=${encodeURIComponent(areaId)}` : '';
  const res = await fetch(`${API_BASE}/api/streets/public${query}`);
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to load street status');
  return data.areas || [];
}

export async function submitWaterReport(payload) {
  const res = await fetch(`${API_BASE}/api/streets/water-report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to save water status');
  return data;
}

export async function adminLogin(password) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Login failed');
  return data;
}

export async function checkAdminSession(token) {
  const res = await fetch(`${API_BASE}/api/admin/session`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.ok;
}

export async function fetchAdminComplaints(token) {
  const res = await fetch(`${API_BASE}/api/admin/complaints`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to load complaints');
  return data;
}

export async function updateAdminComplaintStatus(token, id, payload) {
  const res = await fetch(`${API_BASE}/api/admin/complaints/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to update status');
  return data.complaint;
}

export async function fetchAdminStreets(token) {
  const res = await fetch(`${API_BASE}/api/admin/streets`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseJson(res);
  if (!res.ok) throw makeError(res, data, 'Failed to load street view');
  return data;
}

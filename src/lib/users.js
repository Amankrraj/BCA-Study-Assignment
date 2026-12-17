// Saves the one-time user row (name, college, age) to a Baserow table.
// Set these build-time variables (never hardcode them):
//   VITE_BASEROW_API_URL        default: https://api.baserow.io
//   VITE_BASEROW_DATABASE_TOKEN database API token with create-row access
//   VITE_BASEROW_TABLE_ID       table id from the table URL
// The table needs fields: name, college, age, device_id, created_at.

const API_URL = (import.meta.env.VITE_BASEROW_API_URL || 'https://api.baserow.io').trim().replace(/\/+$/, '');
const TOKEN = (import.meta.env.VITE_BASEROW_DATABASE_TOKEN || '').trim();
const TABLE_ID = (import.meta.env.VITE_BASEROW_TABLE_ID || '').trim();

export const dbReady = Boolean(TOKEN && TABLE_ID);

export async function saveUserToDb(user) {
  if (!dbReady) throw new Error('Database is not set up');
  const url = `${API_URL}/api/database/rows/table/${TABLE_ID}/?user_field_names=true`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Token ' + TOKEN,
    },
    body: JSON.stringify({
      name: user.name,
      college: user.college,
      age: Number(user.age),
      device_id: user.deviceId,
      created_at: user.createdAt,
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

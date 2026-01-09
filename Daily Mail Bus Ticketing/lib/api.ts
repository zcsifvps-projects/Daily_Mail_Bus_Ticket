/* Simple API client wrapper using fetch
   - base URL from `import.meta.env.VITE_API_BASE`
   - basic JSON request/response handling
   - stores token in localStorage under `authToken` (replace with httpOnly cookies in production)
*/

const RAW_BASE = (import.meta as any).env?.VITE_API_BASE || '';
const BASE = RAW_BASE
  ? (RAW_BASE.startsWith('http://') || RAW_BASE.startsWith('https://') ? RAW_BASE : `http://${RAW_BASE}`)
  : '';

const MODE = (import.meta as any).env?.VITE_API_MODE || 'mock';

type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

async function request<T = any>(method: HTTPMethod, path: string, body?: any, opts: { auth?: boolean } = {}) {
  const url = BASE + path;

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opts.auth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const err = new Error((data && data.message) || res.statusText || 'Request failed');
    (err as any).status = res.status;
    (err as any).data = data;
    throw err;
  }

  return data as T;
}

export function setToken(token: string | null) {
  try {
    if (token) localStorage.setItem('authToken', token);
    else localStorage.removeItem('authToken');
  } catch {}
}

export function getToken() {
  try { return localStorage.getItem('authToken'); } catch { return null; }
}

export async function login(email: string, password: string) {
  if (MODE === 'mock') {
    const token = 'mock-token-' + Date.now();
    try { setToken(token); } catch {}
    return { token, user: { id: 'user-' + Date.now(), email } } as any;
  }
  return request<{ token: string; user?: any }>('POST', '/auth/login', { email, password });
}

export async function signup(payload: { firstName?: string; lastName?: string; email: string; phone?: string; password: string }) {
  if (MODE === 'mock') {
    // in mock mode we'll just return success; backend will handle real signup
    return { message: 'signed up' } as any;
  }
  return request<{ message?: string }>('POST', '/auth/signup', payload);
}

export async function me() {
  return request('GET', '/auth/me', undefined, { auth: true });
}

// base exports (extended later with booking helpers)
// export default is declared at end of file to include booking helpers

// --- Booking / swap mock helpers (frontend-only mock when VITE_API_MODE=mock) ---

function readLocalBookings() {
  try {
    const raw = localStorage.getItem('busBookings');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalBookings(list: any[]) {
  try { localStorage.setItem('busBookings', JSON.stringify(list)); } catch {}
}

export async function getBookings() {
  if (MODE === 'live') return request('GET', '/bookings', undefined, { auth: true });
  return readLocalBookings();
}

export async function getBooking(bookingId: string) {
  if (MODE === 'live') return request('GET', `/bookings/${bookingId}`, undefined, { auth: true });
  return readLocalBookings().find((b: any) => b.bookingId === bookingId) || null;
}

export async function searchBuses(params: { from?: string; to?: string; date?: string; strategy?: string }) {
  if (MODE === 'live') return request('GET', `/buses?from=${params.from || ''}&to=${params.to || ''}&date=${params.date || ''}`);

  // simple mock: return 3 sample buses with incremental times
  const base = params.date || new Date().toISOString().slice(0, 10);
  const sample = [
    { id: `BUS-${Date.now()}-1`, name: 'Daily Mail', time: '06:00', fare: 350 },
    { id: `BUS-${Date.now()}-2`, name: 'Daily Mail', time: '09:00', fare: 380 },
    { id: `BUS-${Date.now()}-3`, name: 'Daily Mail', time: '12:00', fare: 300 }
  ];
  return sample;
}

export async function getBusAvailability(busId: string) {
  if (MODE === 'live') return request('GET', `/buses/${busId}/availability`);
  // mock 40 seats with random availability
  const seats = Array.from({ length: 40 }).map((_, i) => ({ seatId: `${Math.floor(i / 4) + 1}${['A','B','C','D'][i % 4]}`, status: Math.random() < 0.3 ? 'paid' : 'available' }));
  return { busId, seats };
}

export async function createBooking(payload: any) {
  if (MODE === 'live') return request('POST', '/bookings', payload, { auth: true });
  const list = readLocalBookings();
  const booking = {
    bookingId: 'BKG' + Date.now().toString().slice(-8),
    createdAt: new Date().toISOString(),
    status: 'confirmed',
    ...payload
  };
  list.unshift(booking);
  writeLocalBookings(list);
  return booking;
}

export async function swapBooking(bookingId: string, opts: { targetBusId?: string; strategy?: string }) {
  if (MODE === 'live') return request('POST', `/bookings/${bookingId}/swap`, opts, { auth: true });

  // local mock swap: find booking, create a new bus entry and assign first available seat
  const list = readLocalBookings();
  const idx = list.findIndex((b: any) => b.bookingId === bookingId);
  if (idx === -1) throw Object.assign(new Error('Booking not found'), { status: 404 });

  // pick a target bus (if provided) or generate a next bus
  let targetBus: any;
  if (opts.targetBusId) {
    targetBus = { id: opts.targetBusId, name: 'Daily Mail', time: '09:00', fare: list[idx].fare || 350 };
  } else {
    targetBus = { id: `BUS-SWAP-${Date.now()}`, name: 'Daily Mail', time: '09:00', fare: (list[idx].fare || 350) + 20 };
  }

  // assign a seat
  const newSeat = `1${['A','B','C','D'][Math.floor(Math.random() * 4)]}`;

  const old = { busId: list[idx].bus?.id || list[idx].bus, seatId: list[idx].passengers?.[0]?.seatId };

  // compute fare diff
  const fareDiff = (targetBus.fare || 0) - (list[idx].fare || 0);

  // update booking
  list[idx] = { ...list[idx], bus: targetBus, fare: targetBus.fare, passengers: (list[idx].passengers || []).map((p: any) => ({ ...p, seatId: newSeat })) };
  writeLocalBookings(list);

  return {
    bookingId,
    oldBusId: old.busId,
    newBusId: targetBus.id,
    oldSeatId: old.seatId,
    newSeatId: newSeat,
    fareDiff,
    status: 'swapped'
  };
}

export default { request, login, signup, me, setToken, getToken, getBookings, getBooking, searchBuses, getBusAvailability, createBooking, swapBooking };

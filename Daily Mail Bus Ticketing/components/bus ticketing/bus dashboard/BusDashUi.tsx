import React, { useState, useEffect } from 'react';
import { NavigateFunction } from 'react-router-dom';
import SwapModal from '../components/SwapModal';
import api from '../../../lib/api';

const primaryColor = 'rgb(0, 172, 238)';
const accentColor = 'rgb(218, 65, 128)';

  const popularRoutes = [
  { name: 'Daily Mail', from: 'Lusaka', to: 'Livingstone', duration: '6h 30min', seats: 12, price: 350 },
  { name: 'Daily Mail', from: 'Lusaka', to: 'Ndola', duration: '4h 15min', seats: 8, price: 280 },
  { name: 'Daily Mail', from: 'Kitwe', to: 'Lusaka', duration: '4h 45min', seats: 15, price: 300 },
];

  const activeTickets = [
    {
      name: 'Daily Mail',
      bus: 'DM-042',
      seat: '12A',
      from: 'Lusaka',
      to: 'Livingstone',
      departure: '06:00 AM',
      valid: true,
    },
  ];

const schedule = [
  { bus: 'DM-101', from: 'Lusaka', to: 'Livingstone', departure: '06:00', arrival: '12:30' },
  { bus: 'DM-102', from: 'Lusaka', to: 'Ndola', departure: '08:00', arrival: '12:15' },
];

const payments = [
  { id: 'TX123456', date: '2026-01-01', amount: 350, method: 'VISA ****1234', status: 'Completed' },
];

interface Props {
  tab: string;
  navigate: NavigateFunction;
  setActiveTab?: (s: string) => void;
}

/* Reusable card for non-dashboard tabs */
const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-white/95 backdrop-blur rounded-xl shadow p-4">
    {children}
  </div>
);

const BusDashUi: React.FC<Props> = ({ tab, navigate, setActiveTab }) => {
  // load/save profile from localStorage
  const loadProfile = () => {
    try {
      const raw = localStorage.getItem('busProfile');
      if (!raw) return { name: '', phone: '', email: '', city: '' };
      return JSON.parse(raw);
    } catch {
      return { name: '', phone: '', email: '', city: '' };
    }
  };

  const saveProfile = (profile: { name: string; phone: string; email: string; city: string }) => {
    try {
      localStorage.setItem('busProfile', JSON.stringify(profile));
      alert('Profile saved');
    } catch {
      alert('Unable to save profile');
    }
  };
  useEffect(() => {
    try { console.debug('[BusDashUi] active tab:', tab); } catch {}
  }, [tab]);
  const [bookings, setBookings] = useState<any[] | null>(null);
  const [swapBookingId, setSwapBookingId] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const list = await api.getBookings();
        if (mounted) setBookings(list);
      } catch (e) {
        console.error(e);
      }
    })();
    return () => { mounted = false; };
  }, []);
  // profile state/hooks must be top-level to avoid hooks order errors
  const [profile, setProfileState] = useState(() => loadProfile());
  useEffect(() => {
    setProfileState(loadProfile());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleChange = (k: keyof typeof profile, v: string) => {
    setProfileState(prev => ({ ...prev, [k]: v }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveProfile(profile);
  };
  /* ---------------- DASHBOARD ---------------- */
  if (tab === 'dashboard') {
    return (
      <div className="space-y-8">
        {/* Profile Card */}
        <div
          className="relative p-8 md:p-10 rounded-2xl flex flex-col md:flex-row justify-between md:items-center text-white shadow-xl overflow-hidden"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25 pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-sm uppercase tracking-widest font-semibold text-white/80 mb-2">
              Welcome to the Bus Ticketing Platform
            </h2>

            <p className="text-3xl md:text-4xl font-extrabold leading-tight">
              Tusalifye Nyirenda
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-white/90">
              <span>+260 97 123 4567</span>
              <span>tureda@gmail.com</span>
              <span>Lusaka</span>
            </div>
          </div>

          {/* Edit Profile moved to sidebar */}
        </div>

        {/* Primary Action */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/bus-tickets')}
            className="px-8 py-3 rounded-xl font-semibold text-white shadow-lg hover:opacity-90 transition"
            style={{ backgroundColor: accentColor }}
          >
            Proceed to Booking
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- MY TICKETS ---------------- */
  if (tab === 'mytickets') {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">My Active Tickets</h2>

        {(bookings && bookings.length ? bookings : activeTickets).map((t: any, i: number) => (
          <Card key={i}>
            <div className="flex justify-between items-center">
              <p className="font-semibold">{t.name || t.bus?.name || 'Daily Mail'}</p>
              <span className={`text-sm font-medium ${t.valid !== false ? 'text-green-600' : 'text-red-600'}`}>
                {t.status === 'confirmed' || t.valid ? 'Valid' : 'Expired'}
              </span>
            </div>

            <p className="text-sm text-gray-600 mt-1">
              Bus {t.bus?.id || t.bus} · Seat {t.passengers?.[0]?.seatId || t.seat}
            </p>
            <p className="text-sm text-gray-600">
              {t.from} → {t.to}
            </p>
            <p className="text-sm text-gray-600">Departure: {t.departure || t.time || ''}</p>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-2 border rounded" onClick={() => alert('View details coming soon')}>View</button>
              <button className="px-3 py-2 bg-[rgb(0,172,238)] text-white rounded" onClick={() => setSwapBookingId(t.bookingId)}>Swap</button>
            </div>
          </Card>
        ))}

        {swapBookingId && (
          <SwapModal
            bookingId={swapBookingId}
            onClose={() => setSwapBookingId(null)}
            onSwapComplete={async () => {
              const list = await api.getBookings();
              setBookings(list);
              setSwapBookingId(null);
            }}
          />
        )}
      </div>
    );
  }

  /* ---------------- ROUTES ---------------- */
  if (tab === 'routes') {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Available Routes</h2>

        {popularRoutes.map((r, i) => (
          <Card key={i}>
            <div className="flex justify-between items-center">
              <span className="font-medium">
                {r.from} → {r.to}
              </span>
              <span className="font-semibold text-gray-900">K{r.price}</span>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  /* ---------------- SCHEDULE ---------------- */
  if (tab === 'schedule') {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Bus Schedule</h2>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="p-3 text-left">Bus</th>
                <th className="p-3 text-left">From</th>
                <th className="p-3 text-left">To</th>
                <th className="p-3 text-left">Departure</th>
                <th className="p-3 text-left">Arrival</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((s, i) => (
                <tr key={i} className="border-t text-sm">
                  <td className="p-3">{s.bus}</td>
                  <td className="p-3">{s.from}</td>
                  <td className="p-3">{s.to}</td>
                  <td className="p-3">{s.departure}</td>
                  <td className="p-3">{s.arrival}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* ---------------- PAYMENTS ---------------- */
  if (tab === 'payments') {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Payments</h2>

        {payments.map((p, i) => (
          <Card key={i}>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{p.id}</p>
                <p className="text-sm text-gray-500">{p.method}</p>
              </div>

              <div className="text-right">
                <p className="font-semibold">K{p.amount}</p>
                <p className="text-sm text-green-600">{p.status}</p>
                <p className="text-xs text-gray-400">{p.date}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  /* ---------------- PROFILE EDITOR ---------------- */
  if (tab === 'profile') {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Edit Profile</h2>

        <div className="bg-white rounded-xl shadow p-6 max-w-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full name</label>
              <input value={profile.name} onChange={e => handleChange('name', e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input value={profile.email} onChange={e => handleChange('email', e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input value={profile.phone} onChange={e => handleChange('phone', e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input value={profile.city} onChange={e => handleChange('city', e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" className="px-4 py-2 bg-[rgb(0,172,238)] text-white rounded">Save</button>
              <button type="button" onClick={() => setActiveTab?.('dashboard')} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return null;
};

export default BusDashUi;

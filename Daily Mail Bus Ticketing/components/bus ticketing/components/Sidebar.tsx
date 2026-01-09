// bus ticketing/components/Sidebar.tsx
import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { type BusTrip } from '../steps/constants';

interface SidebarProps {
  selectedBus: BusTrip | null;
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  };
  setShowFareRules: (show: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedBus, searchParams, setShowFareRules }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: string; type: string; title: string; body: string; time: string; read?: boolean }>>([
    { id: 'n1', type: 'announcement', title: 'New Route Launched', body: 'We now run Lusaka → Ndola express at 08:00 daily.', time: '2h ago' },
    { id: 'n2', type: 'swap', title: 'Seat Swap Available', body: 'A seat opened on the 09:00 bus — you can swap if you prefer an earlier departure.', time: '1d ago' },
    { id: 'n3', type: 'reminder', title: 'Travel Reminder', body: 'Your trip to Livingstone departs tomorrow at 06:00.', time: '3d ago' },
  ]);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  return (
    <div className="bg-gradient-to-br from-pink-700 to-[rgb(218,65,128)] text-white rounded-2xl p-6 sticky top-24 shadow-2xl">
      <h3 className="text-xs font-bold text-white/80 uppercase tracking-widest mb-4">Your Trip</h3>
      
      <div className="mb-6">
        <div className="text-2xl font-black text-white">K{(selectedBus?.price || 0) * searchParams.passengers}</div>
        <div className="text-sm text-white/80">Total Price</div>
      </div>

      <div className="space-y-4 border-t border-white/20 pt-4">
        <div>
          <span className="block text-xs text-white/70 uppercase">Route</span>
          <span className="font-bold">{searchParams.from} to {searchParams.to}</span>
        </div>
        <div>
          <span className="block text-xs text-white/70 uppercase">Date</span>
          <span className="font-bold">{searchParams.date}</span>
        </div>
        <div>
          <span className="block text-xs text-white/70 uppercase">Passengers</span>
          <span className="font-bold">{searchParams.passengers} Person(s)</span>
        </div>
        {selectedBus && (
          <div>
            <span className="block text-xs text-white/70 uppercase">Operator</span>
            <span className="font-bold text-white">{selectedBus.operator}</span>
          </div>
        )}
      </div>

      {/* NB Section for Fare Rules */}
      <div className="mt-6 p-4 bg-white/10 border border-white/20 rounded-xl backdrop-blur-sm">
        <p className="text-xs text-white/90 leading-relaxed">
          <span className="font-bold text-white mr-1">NB:</span>
          Please review the 
          <button 
            onClick={() => setShowFareRules(true)}
            className="text-white underline hover:text-blue-200 font-bold mx-1 transition-colors"
          >
            Fare Rules
          </button>
          before proceeding. By continuing, you agree to the cancellation and change policies.
        </p>
      </div>

      {/* Notifications Button */}
      <div className="mt-6">
        <button
          onClick={() => setShowNotifications(s => !s)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition"
          aria-expanded={showNotifications}
        >
          <Bell size={16} />
          <span className="text-sm font-medium">Notifications</span>
        </button>

        {showNotifications && (
          <div className="mt-3 bg-white text-gray-800 rounded-xl shadow-lg p-3 max-h-64 overflow-auto">
            <div className="flex items-center justify-between mb-2">
              <strong>Notifications</strong>
              <div className="flex items-center gap-2">
                <button onClick={markAllRead} className="text-xs text-gray-500">Mark all read</button>
                <button onClick={() => setShowNotifications(false)} className="text-gray-500"><X size={14} /></button>
              </div>
            </div>

            <ul className="space-y-2">
              {notifications.map(n => (
                <li key={n.id} className={`p-2 rounded ${n.read ? 'bg-gray-50' : 'bg-gray-100'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-sm">{n.title}</div>
                      <div className="text-xs text-gray-600">{n.body}</div>
                    </div>
                    <div className="text-xs text-gray-400 ml-2">{n.time}</div>
                  </div>
                  {!n.read && (
                    <div className="mt-1">
                      <button onClick={() => markRead(n.id)} className="text-xs text-blue-600">Mark read</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
export default Sidebar;
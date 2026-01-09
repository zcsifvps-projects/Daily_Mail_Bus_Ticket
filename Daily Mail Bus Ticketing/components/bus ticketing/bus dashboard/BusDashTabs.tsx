import React, { useState } from 'react';
import {
  Ticket,
  Home,
  MapPin,
  Calendar,
  CreditCard,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import BusDashUi from './BusDashUi';
import { useNavigate } from 'react-router-dom';

const primaryColor = 'rgb(0, 172, 238)';

const dashboardBackground =
  "url('https://res.cloudinary.com/dsztrq47q/image/upload/v1767794991/image_1_1767603404555_ygyjnb.png')";

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'mytickets', label: 'My Tickets', icon: Ticket },
  { key: 'routes', label: 'Routes', icon: MapPin },
  { key: 'schedule', label: 'Schedule', icon: Calendar },
  { key: 'payments', label: 'Payments', icon: CreditCard },
  { key: 'profile', label: 'Profile', icon: User },
];

const BusDashTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  const isDashboard = activeTab === 'dashboard';

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between z-20">
        <nav className="px-4 mt-6 space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg font-medium transition ${
                activeTab === tab.key
                  ? 'text-white'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
              style={activeTab === tab.key ? { backgroundColor: primaryColor } : {}}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-4 mb-6 space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className="flex items-center space-x-3 w-full px-3 py-2 text-gray-600 hover:bg-blue-50 rounded-lg"
          >
            <User size={20} />
            <span>Edit Profile</span>
          </button>

          <button className="flex items-center space-x-3 w-full px-3 py-2 text-gray-600 hover:bg-blue-50 rounded-lg">
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button
            onClick={() => {
              try { localStorage.removeItem('busUser'); } catch {}
              navigate('/bus-signin');
            }}
            className="flex items-center space-x-3 w-full px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main
        className={`relative flex-1 overflow-y-auto ${
          isDashboard ? '' : 'bg-gray-50'
        }`}
        style={
          isDashboard
            ? {
                backgroundImage: dashboardBackground,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : {}
        }
      >
        {/* Gradient overlay (dashboard only) */}
        {isDashboard && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />
        )}

        <div className="relative z-10 p-6 max-w-7xl mx-auto">
          <BusDashUi tab={activeTab} navigate={navigate} setActiveTab={setActiveTab} />
        </div>
      </main>
    </div>
  );
};

export default BusDashTabs;

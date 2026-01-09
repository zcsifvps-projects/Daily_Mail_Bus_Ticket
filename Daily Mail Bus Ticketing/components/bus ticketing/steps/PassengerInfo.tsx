// bus ticketing/steps/PassengerInfo.tsx
import React from 'react';

interface Passenger {
  id: number;
  title: string;
  fullName: string;
  dob: string;
  gender: string;
  seatId?: string;
}

interface PassengerInfoProps {
  contactInfo: { email: string; phone: string };
  setContactInfo: (info: { email: string; phone: string }) => void;
  passengers: Passenger[];
  handlePassengerChange: (id: number, field: keyof Passenger, value: string) => void;
  showErrors: boolean;
  setShowErrors: (show: boolean) => void;
  validatePassengerInfo: () => boolean;
  setStep: (step: number) => void;
}

const PassengerInfo: React.FC<PassengerInfoProps> = ({
  contactInfo,
  setContactInfo,
  passengers,
  handlePassengerChange,
  showErrors,
  setShowErrors,
  validatePassengerInfo,
  setStep
}) => {
  const hasError = (val: string) => showErrors && !val;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Contact Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email Address</label>
            <input 
              type="email" 
              value={contactInfo.email}
              onChange={e => setContactInfo({...contactInfo, email: e.target.value})}
              className={`w-full border rounded-xl px-4 py-3 outline-none transition-all ${hasError(contactInfo.email) ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-300 focus:border-[rgb(0,172,238)]'}`}
              placeholder="john@example.com"
            />
            {hasError(contactInfo.email) && <p className="text-red-500 text-xs mt-1 font-bold">Required</p>}
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Phone Number</label>
            <input 
              type="tel" 
              value={contactInfo.phone}
              onChange={e => setContactInfo({...contactInfo, phone: e.target.value})}
              className={`w-full border rounded-xl px-4 py-3 outline-none transition-all ${hasError(contactInfo.phone) ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-300 focus:border-[rgb(0,172,238)]'}`}
              placeholder="+260 97..."
            />
            {hasError(contactInfo.phone) && <p className="text-red-500 text-xs mt-1 font-bold">Required</p>}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Passenger Details</h2>
        <div className="space-y-8">
          {passengers.map((p, idx) => (
            <div key={p.id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                <span className="bg-slate-100 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">{idx + 1}</span>
                Passenger {idx + 1}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 mb-1">Title</label>
                  <select 
                    value={p.title}
                    onChange={e => handlePassengerChange(p.id, 'title', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:border-[rgb(0,172,238)]"
                  >
                    <option>Mr</option><option>Mrs</option><option>Ms</option><option>Dr</option>
                  </select>
                </div>
                <div className="md:col-span-4">
                  <label className="block text-xs font-bold text-gray-400 mb-1">Full Name</label>
                  <input 
                    type="text"
                    value={p.fullName}
                    onChange={e => handlePassengerChange(p.id, 'fullName', e.target.value)}
                    className={`w-full border rounded-lg p-2.5 outline-none transition-all ${hasError(p.fullName) ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[rgb(0,172,238)]'}`}
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-400 mb-1">Date of Birth</label>
                  <input 
                    type="date"
                    value={p.dob}
                    onChange={e => handlePassengerChange(p.id, 'dob', e.target.value)}
                    className={`w-full border rounded-lg p-2.5 outline-none transition-all ${hasError(p.dob) ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[rgb(0,172,238)]'}`}
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-xs font-bold text-gray-400 mb-1">Gender</label>
                  <select 
                    value={p.gender}
                    onChange={e => handlePassengerChange(p.id, 'gender', e.target.value)}
                    className={`w-full border rounded-lg p-2.5 outline-none transition-all ${hasError(p.gender) ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[rgb(0,172,238)]'}`}
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={() => {
          setShowErrors(true);
          if(validatePassengerInfo()) {
            setStep(5);
            window.scrollTo(0,0);
          } else {
            window.scrollTo(0,0);
          }
        }}
        className="w-full bg-[rgb(0,172,238)] text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors"
      >
        Select Seats
      </button>
    </div>
  );
};

export default PassengerInfo;
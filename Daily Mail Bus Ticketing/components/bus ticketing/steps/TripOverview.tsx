// bus ticketing/steps/TripOverview.tsx
import React from 'react';
import { Bus, FileText, Check, Shield } from 'lucide-react';
import { type BusTrip } from './constants';

interface TripOverviewProps {
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  };
  selectedBus: BusTrip | null;
  setStep: (step: number) => void;
}

const TripOverview: React.FC<TripOverviewProps> = ({
  searchParams,
  selectedBus,
  setStep
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
      <h2 className="text-2xl font-black text-slate-900 mb-6">Trip Overview</h2>
      
      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[rgb(0,172,238)] border border-gray-200">
            <Bus size={24} />
          </div>
          <div>
            <div className="font-bold text-lg text-slate-900">{searchParams.from} → {searchParams.to}</div>
            <div className="text-sm text-gray-500">{new Date(searchParams.date).toDateString()} • {selectedBus?.departureTime}</div>
          </div>
        </div>
      </div>

      {/* Fare Rules Card */}
      <div className="border border-blue-100 bg-blue-50/50 rounded-xl p-5 mb-8">
        <h3 className="font-bold text-blue-900 flex items-center mb-3">
          <Shield size={18} className="mr-2" /> Fare Rules & Policy
        </h3>
        <ul className="space-y-2 text-sm text-blue-800/80">
          <li className="flex items-start"><Check size={14} className="mr-2 mt-0.5" /> Tickets are non-refundable after departure.</li>
          <li className="flex items-start"><Check size={14} className="mr-2 mt-0.5" /> 20kg Luggage allowance per passenger.</li>
          <li className="flex items-start"><Check size={14} className="mr-2 mt-0.5" /> Please arrive 30 mins before departure.</li>
        </ul>
      </div>

      <button 
        onClick={() => setStep(4)}
        className="w-full bg-[rgb(0,172,238)] text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors"
      >
        Proceed to Passenger Details
      </button>
    </div>
  );
};

export default TripOverview;
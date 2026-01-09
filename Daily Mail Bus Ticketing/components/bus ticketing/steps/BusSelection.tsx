import React from 'react';
import { 
  ArrowLeft, 
  Clock, 
  MapPin, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Wifi, 
  Wind, 
  Zap, 
  Info,
  Calendar
} from 'lucide-react';
import { MOCK_BUSES, type BusTrip } from './constants';

interface BusSelectionProps {
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  };
  selectedBus: BusTrip | null;
  expandedBusId: string | null;
  setExpandedBusId: (id: string | null) => void;
  handleBusSelect: (bus: BusTrip) => void;
  setStep: (step: number) => void;
}

const BusSelection: React.FC<BusSelectionProps> = ({
  searchParams,
  expandedBusId,
  setExpandedBusId,
  handleBusSelect,
  setStep
}) => {
  return (
    <div
      className="relative min-h-screen"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dsztrq47q/image/upload/v1767794991/image_1_1767603404555_ygyjnb.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Navigation & Summary Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <button 
            onClick={() => setStep(1)} 
            className="flex items-center text-white/80 hover:text-white transition-colors font-semibold group w-fit"
          >
            <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 mr-3">
              <ArrowLeft size={18} />
            </div>
            Back to Search
          </button>

          <div className="bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-3 shadow-lg flex items-center gap-6">
            <div className="flex items-center text-sm font-bold text-slate-800">
              <span>{searchParams.from}</span>
              <ArrowRight size={14} className="mx-3 text-[rgb(0,172,238)]" />
              <span>{searchParams.to}</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center text-sm text-slate-500 font-medium">
              <Calendar size={14} className="mr-2" />
              {new Date(searchParams.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-white tracking-tight">
            Available Departures
          </h2>
          <span className="text-sm font-bold text-white/60 uppercase tracking-widest">
            {MOCK_BUSES.length} Buses Found
          </span>
        </div>

        <div className="space-y-4">
          {MOCK_BUSES.length > 0 ? (
            MOCK_BUSES.map(bus => {
              const isExpanded = expandedBusId === bus.id;

              return (
                <div
                  key={bus.id}
                  className={`bg-white/95 backdrop-blur-xl rounded-3xl border-2 transition-all duration-300 ${
                    isExpanded
                      ? 'border-[rgb(0,172,238)] shadow-2xl ring-4 ring-blue-500/20'
                      : 'border-white/30 hover:border-white/60 shadow-lg'
                  }`}
                >
                  {/* Main Info Row */}
                  <div className="p-5 md:p-8 flex flex-col lg:flex-row items-center gap-8">
                    {/* Operator */}
                    <div className="flex items-center gap-4 w-full lg:w-1/4">
                      <div className={`w-14 h-14 rounded-2xl ${bus.color} flex items-center justify-center text-white font-black text-2xl shadow-inner`}>
                        {bus.operator.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-lg">
                          {bus.operator}
                        </h3>
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase bg-slate-100 text-slate-500 border border-slate-200 mt-1">
                          {bus.type}
                        </span>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex-grow w-full lg:w-auto flex items-center justify-between px-2 md:px-8">
                      <div className="text-center">
                        <span className="block text-xl font-black text-slate-900">
                          {bus.departureTime}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">
                          Departs
                        </span>
                      </div>

                      <div className="flex-grow mx-4 flex flex-col items-center">
                        <span className="text-[11px] font-bold text-slate-400 mb-1">
                          {bus.duration}
                        </span>
                        <div className="relative w-full flex items-center">
                          <div className="h-[2px] w-full bg-slate-100 rounded-full" />
                          <div className="absolute w-2 h-2 rounded-full bg-white border-2 border-[rgb(0,172,238)] left-0" />
                          <div className="absolute w-2 h-2 rounded-full bg-white border-2 border-[rgb(218,65,128)] right-0" />
                        </div>
                        <span className="text-[10px] font-bold text-[rgb(0,172,238)] uppercase mt-1">
                          Direct Trip
                        </span>
                      </div>

                      <div className="text-center">
                        <span className="block text-xl font-black text-slate-900">
                          18:30
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">
                          Arrives
                        </span>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l border-slate-100 pt-5 lg:pt-0 lg:pl-8">
                      <div>
                        <span className="text-3xl font-black text-slate-900">
                          K{bus.price}
                        </span>
                        <div className={`text-xs font-bold ${bus.seatsAvailable < 5 ? 'text-red-500' : 'text-emerald-500'}`}>
                          {bus.seatsAvailable} seats left
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setExpandedBusId(isExpanded ? null : bus.id)
                          }
                          className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          {isExpanded ? <ChevronUp /> : <Info />}
                        </button>
                        <button
                          onClick={() => handleBusSelect(bus)}
                          className="bg-[rgb(0,172,238)] hover:bg-blue-600 text-white font-black py-3 px-6 rounded-xl shadow-lg transition-all active:scale-95"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-20 bg-white/90 rounded-3xl">
              <Clock size={32} className="mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">
                No buses found
              </h3>
              <p className="text-slate-500">
                Try adjusting your travel date or check back later.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusSelection;

import React, { useMemo } from 'react';
import {
  MapPin,
  Calendar,
  User,
  Loader2,
  AlertCircle,
  ArrowLeftRight,
  ChevronDown
} from 'lucide-react';
import { ZAMBIAN_CITIES } from './constants';

interface SearchProps {
  searchParams: {
    from: string;
    to: string;
    date: string;
    passengers: number;
  };
  setSearchParams: React.Dispatch<React.SetStateAction<any>>;
  isLoading: boolean;
  errorMsg: string;
  activeDropdown: 'from' | 'to' | null;
  setActiveDropdown: (dropdown: 'from' | 'to' | null) => void;
  handleSearchSubmit: () => void;
}

const Search: React.FC<SearchProps> = ({
  searchParams,
  setSearchParams,
  isLoading,
  errorMsg,
  activeDropdown,
  setActiveDropdown,
  handleSearchSubmit,
}) => {

  const filteredCities = useMemo(() => ({
    from: ZAMBIAN_CITIES.filter(c => c !== searchParams.to),
    to: ZAMBIAN_CITIES.filter(c => c !== searchParams.from)
  }), [searchParams.from, searchParams.to]);

  const handleSwap = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchParams((prev: any) => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dsztrq47q/image/upload/v1767794991/image_1_1767603404555_ygyjnb.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 md:py-20 animate-in fade-in duration-700">
        <div className="text-center mb-10 text-white">
          
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            Book Your Tickets
          </h1>
          <p className="text-white/80 text-lg max-w-md mx-auto">
            Daily Mail Travel — Safe, reliable, and comfortable journeys across Zambia.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 max-w-4xl mx-auto border border-gray-100 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-x-6 mb-6 relative">

            {/* From */}
            <div className="relative">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                Origin
              </label>
              <button
                type="button"
                className={`w-full flex items-center border-2 rounded-2xl px-4 py-4 transition-all ${
                  activeDropdown === 'from'
                    ? 'border-[rgb(0,172,238)] ring-4 ring-blue-50'
                    : 'border-slate-100 bg-slate-50'
                }`}
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'from' ? null : 'from')
                }
              >
                <MapPin className="text-[rgb(0,172,238)] mr-3" size={22} />
                <span className="font-bold text-lg truncate">
                  {searchParams.from || 'Select Origin'}
                </span>
                <ChevronDown
                  className={`ml-auto transition-transform ${
                    activeDropdown === 'from' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeDropdown === 'from' && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl z-50">
                  {filteredCities.from.map(city => (
                    <button
                      key={city}
                      className="w-full px-5 py-3 text-left hover:bg-blue-50 font-semibold"
                      onClick={() => {
                        setSearchParams((p: any) => ({ ...p, from: city }));
                        setActiveDropdown(null);
                      }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Swap */}
            <div className="hidden md:flex absolute left-1/2 top-[58%] -translate-x-1/2 z-10">
              <button
                onClick={handleSwap}
                className="p-2 bg-white rounded-full border shadow-md hover:border-[rgb(0,172,238)]"
              >
                <ArrowLeftRight size={20} />
              </button>
            </div>

            {/* To */}
            <div className="relative">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                Destination
              </label>
              <button
                type="button"
                className={`w-full flex items-center border-2 rounded-2xl px-4 py-4 transition-all ${
                  activeDropdown === 'to'
                    ? 'border-[rgb(218,65,128)] ring-4 ring-pink-50'
                    : 'border-slate-100 bg-slate-50'
                }`}
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'to' ? null : 'to')
                }
              >
                <MapPin className="text-[rgb(218,65,128)] mr-3" size={22} />
                <span className="font-bold text-lg truncate">
                  {searchParams.to || 'Select Destination'}
                </span>
                <ChevronDown
                  className={`ml-auto transition-transform ${
                    activeDropdown === 'to' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeDropdown === 'to' && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl z-50">
                  {filteredCities.to.map(city => (
                    <button
                      key={city}
                      className="w-full px-5 py-3 text-left hover:bg-pink-50 font-semibold"
                      onClick={() => {
                        setSearchParams((p: any) => ({ ...p, to: city }));
                        setActiveDropdown(null);
                      }}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
                Travel Date
              </label>
              <input
                type="date"
                min={today}
                value={searchParams.date}
                onChange={(e) =>
                  setSearchParams((p: any) => ({ ...p, date: e.target.value }))
                }
                className="w-full border-2 rounded-2xl px-4 py-4 font-bold"
              />
            </div>

            {/* Passengers */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
                Passengers
              </label>
              <select
                value={searchParams.passengers}
                onChange={(e) =>
                  setSearchParams((p: any) => ({
                    ...p,
                    passengers: parseInt(e.target.value),
                  }))
                }
                className="w-full border-2 rounded-2xl px-4 py-4 font-bold"
              >
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n} value={n}>
                    {n} Passenger{n > 1 && 's'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex gap-3 font-bold">
              <AlertCircle />
              {errorMsg}
            </div>
          )}

          <button
            onClick={handleSearchSubmit}
            disabled={isLoading}
            className="w-full bg-[rgb(0,172,238)] text-white font-black text-xl py-5 rounded-2xl"
          >
            {isLoading ? 'Finding Best Routes...' : 'Search Available Buses'}
          </button>
        </div>

        <div className="mt-12 text-center text-white/70 text-sm font-medium">
          Popular: Lusaka to Livingstone • Kitwe to Ndola • Solwezi to Lusaka
        </div>
      </div>
    </div>
  );
};

export default Search;

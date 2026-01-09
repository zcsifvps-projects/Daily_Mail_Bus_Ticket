// bus ticketing/steps/SeatSelection.tsx
import React from 'react';
import { Armchair, X } from 'lucide-react';

interface Seat {
  id: string;
  status: 'available' | 'paid' | 'selected';
  type: 'window' | 'aisle';
  price?: number;
}

interface Passenger {
  id: number;
  title: string;
  fullName: string;
  dob: string;
  gender: string;
  seatId?: string;
}

interface SeatSelectionProps {
  passengers: Passenger[];
  seats: Seat[];
  interactingSeat: string | null;
  handleSeatInteraction: (seatId: string) => void;
  confirmSeatSelection: (seatId: string) => void;
  deselectSeat: (seatId: string) => void;
  setInteractingSeat: (seatId: string | null) => void;
  setStep: (step: number) => void;
}

const SeatSelection: React.FC<SeatSelectionProps> = ({
  passengers,
  seats,
  interactingSeat,
  handleSeatInteraction,
  confirmSeatSelection,
  deselectSeat,
  setInteractingSeat,
  setStep
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
      {/* Left: Passenger List & Assignments */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-black text-slate-900 mb-6">Assign Seats</h2>
        <div className="space-y-3">
          {passengers.map((p, idx) => (
            <div key={p.id} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${p.seatId ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${p.seatId ? 'bg-[rgb(0,172,238)] text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {idx + 1}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{p.fullName || `Passenger ${idx+1}`}</div>
                  <div className="text-xs text-gray-500">{p.seatId ? `Seat: ${p.seatId}` : 'No seat selected'}</div>
                </div>
              </div>
              {p.seatId && (
                <button onClick={() => deselectSeat(p.seatId!)} className="text-gray-400 hover:text-red-500">
                  <X size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-xs font-medium text-gray-600">
            <div className="flex items-center"><div className="w-3 h-3 bg-green-500 rounded mr-2"></div> Available</div>
            <div className="flex items-center"><div className="w-3 h-3 bg-black rounded mr-2"></div> Sold</div>
            <div className="flex items-center"><div className="w-3 h-3 bg-blue-500 rounded mr-2"></div> Selected</div>
          </div>
        </div>
      </div>

      {/* Right: Visual Seat Grid */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 relative">
        <div className="flex justify-center mb-6 opacity-30">
          <Armchair size={32} />
        </div>
        
        <div className="flex justify-center">
          <div className="grid grid-cols-5 gap-3 w-fit relative">
            {/* Rows */}
            {Array.from({ length: 10 }).map((_, r) => {
              const rowNum = r + 1;
              const rowSeats = ['A', 'B', 'AISLE', 'C', 'D'].map(col => {
                if (col === 'AISLE') return null;
                const seatId = `${rowNum}${col}`;
                const seat = seats.find(s => s.id === seatId);
                return seat;
              });

              return (
                <React.Fragment key={r}>
                  {/* Left Pair */}
                  {rowSeats.slice(0, 2).map(seat => seat && (
                    <div key={seat.id} className="relative">
                      <button
                        disabled={seat.status === 'paid'}
                        onClick={() => handleSeatInteraction(seat.id)}
                        className={`
                          w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all
                          ${seat.status === 'paid' ? 'bg-black text-gray-600 cursor-not-allowed' : ''}
                          ${seat.status === 'available' ? 'bg-green-500 hover:bg-green-600 text-white shadow-sm hover:scale-105 active:scale-95' : ''}
                          ${seat.status === 'selected' ? 'bg-blue-500 text-white ring-2 ring-blue-200' : ''}
                        `}
                      >
                        {seat.id}
                      </button>
                    </div>
                  ))}

                  {/* Aisle */}
                  <div className="text-center text-[10px] text-gray-300 font-mono py-2">{rowNum}</div>

                  {/* Right Pair */}
                  {rowSeats.slice(3, 5).map(seat => seat && (
                    <div key={seat.id} className="relative">
                      <button
                        disabled={seat.status === 'paid'}
                        onClick={() => handleSeatInteraction(seat.id)}
                        className={`
                          w-10 h-10 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all
                          ${seat.status === 'paid' ? 'bg-black text-gray-600 cursor-not-allowed' : ''}
                          ${seat.status === 'available' ? 'bg-green-500 hover:bg-green-600 text-white shadow-sm hover:scale-105 active:scale-95' : ''}
                          ${seat.status === 'selected' ? 'bg-blue-500 text-white ring-2 ring-blue-200' : ''}
                        `}
                      >
                        {seat.id}
                      </button>
                    </div>
                  ))}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal for Seat Confirmation */}
      {interactingSeat && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm scale-100 animate-in zoom-in-95 duration-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-50 text-[rgb(0,172,238)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Armchair size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-1">Seat {interactingSeat}</h3>
              <p className="text-gray-500 font-medium">
                {seats.find(s => s.id === interactingSeat)?.type === 'window' ? 'Window' : 'Aisle'} Seat
              </p>
              <div className="mt-2 inline-block bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">
                Available
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setInteractingSeat(null)}
                className="py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => confirmSeatSelection(interactingSeat)}
                className="py-3 rounded-xl font-bold text-white bg-[rgb(0,172,238)] hover:bg-blue-600 transition-colors shadow-lg"
              >
                Confirm Seat
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="lg:col-span-2">
        <button 
          disabled={passengers.some(p => !p.seatId)}
          onClick={() => setStep(6)}
          className="w-full bg-[rgb(0,172,238)] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
};

export default SeatSelection;
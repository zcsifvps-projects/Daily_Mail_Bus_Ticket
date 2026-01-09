// bus ticketing/components/SeatGrid.tsx
import React from 'react';
import { Armchair } from 'lucide-react';

interface Seat {
  id: string;
  status: 'available' | 'paid' | 'selected';
  type: 'window' | 'aisle';
  price?: number;
}

interface SeatGridProps {
  seats: Seat[];
  onSeatClick: (seatId: string) => void;
}

const SeatGrid: React.FC<SeatGridProps> = ({ seats, onSeatClick }) => {
  return (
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
                      onClick={() => onSeatClick(seat.id)}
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
                      onClick={() => onSeatClick(seat.id)}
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
  );
};

export default SeatGrid;
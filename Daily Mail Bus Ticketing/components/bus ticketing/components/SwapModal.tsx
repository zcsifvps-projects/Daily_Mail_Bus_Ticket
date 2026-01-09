import React, { useEffect, useState } from 'react';
import api from '../../../lib/api';

interface Props {
  bookingId: string;
  onClose: () => void;
  onSwapComplete?: () => void;
}

const SwapModal: React.FC<Props> = ({ bookingId, onClose, onSwapComplete }) => {
  const [booking, setBooking] = useState<any | null>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const b = await api.getBooking(bookingId);
        if (!mounted) return;
        setBooking(b);
        const results = await api.searchBuses({ from: b?.from, to: b?.to, date: b?.date, strategy: 'next' });
        if (!mounted) return;
        // filter out same bus
        const list = results.filter((r: any) => (b?.bus?.id || b?.bus) !== r.id);
        setCandidates(list);
        if (list.length) setSelected(list[0]);
      } catch (e) {
        console.error(e);
      }
    })();
    return () => { mounted = false; };
  }, [bookingId]);

  const handleConfirm = async () => {
    if (!selected || !booking) return;
    setProcessing(true);
    try {
      const res = await api.swapBooking(booking.bookingId, { targetBusId: selected.id });
      alert(`Swap successful. New seat: ${res.newSeatId} ${res.fareDiff ? `(fare diff: ${res.fareDiff})` : ''}`);
      onSwapComplete?.();
      onClose();
    } catch (err: any) {
      alert(err?.message || 'Swap failed');
      // refresh candidates
      try {
        const results = await api.searchBuses({ from: booking?.from, to: booking?.to, date: booking?.date, strategy: 'next' });
        setCandidates(results.filter((r: any) => (booking?.bus?.id || booking?.bus) !== r.id));
        if (!selected && results.length) setSelected(results[0]);
      } catch {}
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Swap ticket</h3>
          <button onClick={onClose} className="text-sm text-gray-500">Close</button>
        </div>

        {booking ? (
          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              Current: <strong>{booking.bus?.id || booking.bus}</strong> · Seat <strong>{booking.passengers?.[0]?.seatId}</strong>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Next available departures</p>
              {candidates.length ? (
                <div className="space-y-2">
                  {candidates.map((c) => (
                    <label key={c.id} className={`flex items-center p-3 rounded border ${selected?.id === c.id ? 'border-[rgb(0,172,238)] bg-[rgba(0,172,238,0.06)]' : 'border-gray-100'}`}>
                      <input type="radio" name="candidate" checked={selected?.id === c.id} onChange={() => setSelected(c)} className="mr-3" />
                      <div>
                        <div className="font-medium">{c.name} · {c.time}</div>
                        <div className="text-sm text-gray-500">Fare: K{c.fare}</div>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No other departures available.</p>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <button className="px-4 py-2 border rounded" onClick={onClose}>Cancel</button>
              <button className="px-4 py-2 bg-[rgb(0,172,238)] text-white rounded" disabled={!selected || processing} onClick={handleConfirm}>{processing ? 'Processing...' : 'Confirm swap'}</button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">Loading booking...</div>
        )}
      </div>
    </div>
  );
};

export default SwapModal;

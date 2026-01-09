// bus ticketing/components/FareRulesModal.tsx
import React from 'react';
import { FileText, X, Check } from 'lucide-react';

interface FareRulesModalProps {
  setShowFareRules: (show: boolean) => void;
}

const FareRulesModal: React.FC<FareRulesModalProps> = ({ setShowFareRules }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-xl font-black text-slate-900 flex items-center">
            <FileText size={24} className="mr-2 text-[rgb(0,172,238)]" />
            Fare Rules & Conditions
          </h3>
          <button onClick={() => setShowFareRules(false)} className="text-gray-400 hover:text-slate-900 transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto text-sm text-gray-700 leading-relaxed space-y-6">
          
          <div>
            <h4 className="font-bold text-lg mb-2">Bus Fares, Fees, and Conditions</h4>
            <p>When it comes to bus fares and related fees, we aim to be fully transparent—no hidden charges and no unexpected surprises. Please review the information below carefully so you understand what fees may apply, and, where possible, how to avoid them.</p>
            <p className="mt-2 text-xs text-gray-500 font-mono">Fare Reference: BUS-ECO-STANDARD</p>
          </div>

          {/* Penalties & Changes */}
          <div className="bg-slate-50 p-4 rounded-xl border border-gray-200">
            <h4 className="font-black text-slate-900 uppercase mb-3">Penalties & Changes</h4>
            
            <div className="mb-4">
              <h5 className="font-bold text-xs uppercase text-gray-500 mb-1">Any Time Prior to Departure</h5>
              <ul className="list-disc pl-5 space-y-1">
                <li><span className="font-bold">Change Fee:</span> USD 10.00 per passenger, per transaction.</li>
                <li>Date or time changes are permitted subject to seat availability.</li>
                <li>Fare difference, if any, must be paid at the time of change.</li>
              </ul>
            </div>

            <div className="mb-4">
              <h5 className="font-bold text-xs uppercase text-gray-500 mb-1">No-Show</h5>
              <ul className="list-disc pl-5 space-y-1">
                <li><span className="font-bold">No-Show Fee:</span> USD 10.00</li>
                <li>Applies if the passenger fails to board the bus on the scheduled departure date and time.</li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-xs uppercase text-gray-500 mb-1">Cancellations</h5>
              <ul className="list-disc pl-5 space-y-1">
                <li>Ticket is non-refundable, unless otherwise stated for a specific fare type.</li>
              </ul>
            </div>
          </div>

          {/* Important Notes */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">Important Notes</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>All applicable conditions listed below must be satisfied in addition to the charges stated above.</li>
              <li>Fees are applied per passenger and per ticket unless specified otherwise.</li>
            </ul>
          </div>

          {/* Detailed Conditions */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">Changes – Detailed Conditions</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>A change includes any modification to travel date, departure time, route, or boarding point.</li>
              <li>Change fees apply per passenger, per transaction.</li>
              <li>Children occupying a seat are subject to the same change fees as adults.</li>
              <li>Changes are permitted only within the validity of the original ticket.</li>
              <li>One complimentary date change may be permitted if the original service is cancelled or rescheduled by the operator.</li>
            </ul>
          </div>

          {/* Route Changes */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">Route Changes (Rerouting)</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Rerouting to a sector of equal or higher fare is permitted upon payment of the fare difference plus applicable change fee.</li>
              <li>Rerouting to a sector of lower fare is permitted; however, any residual fare difference will not be refunded.</li>
              <li>Applicable change fees will still apply.</li>
            </ul>
          </div>

          {/* No Show Conditions */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">No-Show Conditions</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>A passenger is considered a no-show if they fail to board the bus at the scheduled departure time.</li>
              <li>No-show fees apply in addition to any change or cancellation penalties.</li>
              <li>Same-day change requests made after scheduled departure time are treated as no-shows.</li>
              <li>Tickets not changed or cancelled before departure will automatically be classified as no-shows.</li>
              <li>No-show fees are non-commissionable.</li>
              <li>In the event of a no-show, the ticket becomes invalid for travel or refund.</li>
            </ul>
          </div>
          
          {/* Upgrades/Downgrades */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">Upgrades & Downgrades</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-bold">Seat Upgrades:</span> Permitted if available. Fare difference collected. Change fees may be waived.</li>
              <li><span className="font-bold">Voluntary Downgrades:</span> No refunds provided. Residual amount cannot be used for fees.</li>
            </ul>
          </div>

          {/* General */}
          <div>
            <h4 className="font-black text-slate-900 uppercase mb-2">General Policies</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li><span className="font-bold">Penalty Fee Application:</span> Highest applicable penalty applies when multiple components exist. Penalties applied per passenger.</li>
              <li><span className="font-bold">Repricing:</span> Voluntary changes require reissuance based on current fares.</li>
              <li><span className="font-bold">Partially Used Tickets:</span> Unused portions are non-refundable after travel commences.</li>
              <li><span className="font-bold">Refunds:</span> Fees are non-commissionable. Non-refundable tickets have no value after cancellation.</li>
              <li><span className="font-bold">Out-of-Sequence:</span> Tickets must be used in order. Skipping legs forfeits the ticket.</li>
            </ul>
          </div>

          {/* Waivers & Consumer Protection */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">Waivers & Consumer Protection</h4>
            <ul className="list-disc pl-5 space-y-1 text-blue-800">
              <li>Fees may be waived for death of passenger/immediate family (documentation required).</li>
              <li>No waiver for illness unless required by local law.</li>
              <li>Where required by local law, cooling-off periods may apply for full refunds.</li>
            </ul>
          </div>

        </div>
        <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          <button 
            onClick={() => setShowFareRules(false)}
            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default FareRulesModal;
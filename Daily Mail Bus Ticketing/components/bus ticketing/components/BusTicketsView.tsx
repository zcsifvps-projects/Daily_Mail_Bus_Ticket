// bus ticketing/components/BusTicketsView.tsx
import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Search from '../steps/Search';
import BusSelection from '../steps/BusSelection';
import TripOverview from '../steps/TripOverview';
import PassengerInfo from '../steps/PassengerInfo';
import SeatSelection from '../steps/SeatSelection';
import Payment from '../steps/Payment';
import FareRulesModal from './FareRulesModal';
import Sidebar from './Sidebar';
import api from '../../../lib/api';
import { MOCK_BUSES, MOBILE_MONEY_PROVIDERS, type BusTrip, type MobileMoneyProvider } from '../steps/constants';

interface BusTicketsViewProps {
  onBack: () => void;
  onBookingComplete?: () => void; // callback when booking/payment is done
}

interface Passenger {
  id: number;
  title: string;
  fullName: string;
  dob: string;
  gender: string;
  seatId?: string;
}

interface Seat {
  id: string;
  status: 'available' | 'paid' | 'selected';
  type: 'window' | 'aisle';
  price?: number;
}

interface PaymentState {
  method: 'mobileMoney' | 'card' | null;
  provider: MobileMoneyProvider | null;
  phoneNumber: string;
  isProcessing: boolean;
  showQRCode: boolean;
  transactionId: string;
}

const BusTicketsView: React.FC<BusTicketsViewProps> = ({ onBack, onBookingComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);

  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });

  const [selectedBus, setSelectedBus] = useState<BusTrip | null>(null);
  const [contactInfo, setContactInfo] = useState({ email: '', phone: '' });
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [showErrors, setShowErrors] = useState(false);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [interactingSeat, setInteractingSeat] = useState<string | null>(null);

  const [payment, setPayment] = useState<PaymentState>({
    method: null,
    provider: null,
    phoneNumber: '',
    isProcessing: false,
    showQRCode: false,
    transactionId: ''
  });

  const [expandedBusId, setExpandedBusId] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<'from' | 'to' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showFareRules, setShowFareRules] = useState(false);

  // Initialize seats when a bus is selected
  useEffect(() => {
    if (selectedBus) {
      const newSeats: Seat[] = [];
      const totalRows = 10;
      ['A', 'B', 'C', 'D'].forEach((col) => {
        for (let r = 1; r <= totalRows; r++) {
          const id = `${r}${col}`;
          const status: Seat['status'] = Math.random() < 0.3 ? 'paid' : 'available';
          newSeats.push({ id, status, type: col === 'A' || col === 'D' ? 'window' : 'aisle' });
        }
      });
      setSeats(newSeats);
    }
  }, [selectedBus]);

  // --- Handler Functions ---
  const handleSearchSubmit = () => {
    setErrorMsg('');
    if (!searchParams.from || !searchParams.to || !searchParams.date) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    if (searchParams.from === searchParams.to) {
      setErrorMsg('Origin and Destination cannot be the same.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const initialPassengers = Array.from({ length: searchParams.passengers }).map((_, i) => ({
        id: i + 1,
        title: 'Mr',
        fullName: '',
        dob: '',
        gender: ''
      }));
      setPassengers(initialPassengers);
      setStep(2);
      window.scrollTo(0, 0);
    }, 800);
  };

  const handleBusSelect = (bus: BusTrip) => {
    setSelectedBus(bus);
    setStep(3);
    window.scrollTo(0, 0);
  };

  const handlePassengerChange = (id: number, field: keyof Passenger, value: string) => {
    setPassengers(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const validatePassengerInfo = () => {
    if (!contactInfo.email || !contactInfo.phone) return false;
    return passengers.every(p => p.fullName && p.gender && p.dob);
  };

  const handleSeatInteraction = (seatId: string) => setInteractingSeat(seatId);

  const confirmSeatSelection = (seatId: string) => {
    const passengerNeedingSeat = passengers.find(p => !p.seatId);
    if (passengerNeedingSeat) {
      setPassengers(prev => prev.map(p => p.id === passengerNeedingSeat.id ? { ...p, seatId } : p));
      setSeats(prev => prev.map(s => s.id === seatId ? { ...s, status: 'selected' } : s));
    } else {
      alert("All passengers already have seats assigned. Deselect a seat to change.");
    }
    setInteractingSeat(null);
  };

  const deselectSeat = (seatId: string) => {
    setPassengers(prev => prev.map(p => p.seatId === seatId ? { ...p, seatId: undefined } : p));
    setSeats(prev => prev.map(s => s.id === seatId ? { ...s, status: 'available' } : s));
  };

  // --- Mobile Money Payment Integration ---
  const handleMobileMoneyPayment = () => {
    if (!payment.provider) return alert('Please select a mobile money provider');
    if (!payment.phoneNumber || payment.phoneNumber.length < 9) return alert('Enter a valid phone number');

    setPayment(prev => ({ ...prev, isProcessing: true }));

    setTimeout(() => {
      const transactionId = 'TX' + Date.now().toString().slice(-8);
      setPayment(prev => ({ ...prev, isProcessing: false, showQRCode: true, transactionId }));

      // Simulate QR confirmation after 10s
        (async () => {
          alert(`Payment confirmed! Transaction ID: ${transactionId}`);
          setPayment(prev => ({
            ...prev,
            showQRCode: false,
            method: null,
            provider: null,
            phoneNumber: ''
          }));

          try {
            // Create booking in local mock storage so dashboard can show it
            await api.createBooking({
              bus: selectedBus,
              passengers,
              contact: contactInfo,
              fare: selectedBus?.fare || 0,
              from: searchParams.from,
              to: searchParams.to,
              date: searchParams.date
            });
          } catch (err) {
            // fail silently for mock
            console.error('createBooking failed', err);
          }

          // Reset wizard and return to Bus Dashboard
          setStep(1);
          setSelectedBus(null);
          setPassengers([]);
          setSeats([]);
          if (onBookingComplete) onBookingComplete(); // <- Callback to navigate to Bus Dashboard
        })();
    }, 2000);
  };

  return (
    <div className="flex-grow bg-slate-50 min-h-screen font-sans">
      <div className="bg-white border-b border-gray-200 py-4 px-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <button
              onClick={() => (step === 1 ? onBack() : setStep(step - 1))}
              className="flex items-center text-gray-500 hover:text-[rgb(0,172,238)] text-sm font-bold"
            >
              <ArrowLeft size={16} className="mr-1" /> {step === 1 ? 'Back' : 'Previous'}
            </button>
          </div>

          <div className="text-sm font-bold text-gray-400">
            {step > 1 ? (
              <>Step <span className="text-[rgb(0,172,238)]">{step}</span> of 6</>
            ) : (
              <span className="text-gray-500">Search for buses</span>
            )}
          </div>
        </div>
      </div>

      {/* Layout Switch */}
      {step <= 2 ? (
        <>
          {step === 1 && (
            <Search
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              isLoading={isLoading}
              errorMsg={errorMsg}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              handleSearchSubmit={handleSearchSubmit}
              setStep={setStep}
            />
          )}
          {step === 2 && (
            <BusSelection
              searchParams={searchParams}
              selectedBus={selectedBus}
              expandedBusId={expandedBusId}
              setExpandedBusId={setExpandedBusId}
              handleBusSelect={handleBusSelect}
              setStep={setStep}
            />
          )}
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              {step === 3 && <TripOverview searchParams={searchParams} selectedBus={selectedBus} setStep={setStep} />}
              {step === 4 && <PassengerInfo
                contactInfo={contactInfo}
                setContactInfo={setContactInfo}
                passengers={passengers}
                handlePassengerChange={handlePassengerChange}
                showErrors={showErrors}
                setShowErrors={setShowErrors}
                validatePassengerInfo={validatePassengerInfo}
                setStep={setStep}
              />}
              {step === 5 && <SeatSelection
                passengers={passengers}
                seats={seats}
                interactingSeat={interactingSeat}
                handleSeatInteraction={handleSeatInteraction}
                confirmSeatSelection={confirmSeatSelection}
                deselectSeat={deselectSeat}
                setInteractingSeat={setInteractingSeat}
                setStep={setStep}
              />}
              {step === 6 && <Payment
                selectedBus={selectedBus}
                passengers={passengers}
                payment={payment}
                setPayment={setPayment}
                handleMobileMoneyPayment={handleMobileMoneyPayment}
              />}
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <Sidebar selectedBus={selectedBus} searchParams={searchParams} setShowFareRules={setShowFareRules} />
            </div>
          </div>
        </div>
      )}

      {showFareRules && <FareRulesModal setShowFareRules={setShowFareRules} />}
    </div>
  );
};

export default BusTicketsView;

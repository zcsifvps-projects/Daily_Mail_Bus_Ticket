// bus ticketing/steps/Payment.tsx
import React from 'react';
import { 
  Smartphone, CreditCard, QrCode, X, Shield, FileText, 
  ChevronDown, Loader2 
} from 'lucide-react';
import { type BusTrip, MOBILE_MONEY_PROVIDERS, type MobileMoneyProvider } from './constants';

interface PaymentState {
  method: 'mobileMoney' | 'card' | null;
  provider: MobileMoneyProvider | null;
  phoneNumber: string;
  isProcessing: boolean;
  showQRCode: boolean;
  transactionId: string;
}

interface PaymentProps {
  selectedBus: BusTrip | null;
  passengers: Array<{ id: number; seatId?: string }>;
  payment: PaymentState;
  setPayment: (payment: PaymentState) => void;
  handleMobileMoneyPayment: () => void;
}

const Payment: React.FC<PaymentProps> = ({
  selectedBus,
  passengers,
  payment,
  setPayment,
  handleMobileMoneyPayment
}) => {
  const baseFare = (selectedBus?.price || 0) * passengers.length;
  const total = baseFare;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
      <h2 className="text-2xl font-black text-slate-900 mb-6">Payment & Review</h2>
      
      {/* Order Summary */}
      <div className="bg-slate-50 rounded-xl p-6 mb-8">
        <h3 className="font-bold text-slate-900 mb-4 flex items-center">
          <FileText size={20} className="mr-2" />
          Order Summary
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Bus Fare ({passengers.length} passengers × K{selectedBus?.price})</span>
            <span className="font-bold">K{baseFare}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Service Fees</span>
            <span className="font-bold">K0</span>
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-xl">
            <span className="font-bold text-slate-900">Grand Total</span>
            <span className="font-black text-[rgb(0,172,238)]">K{total}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="space-y-4 mb-8">
        {/* Mobile Money Section */}
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <button 
            onClick={() => setPayment({ 
              ...payment, 
              method: payment.method === 'mobileMoney' ? null : 'mobileMoney' 
            })}
            className={`w-full p-4 font-bold flex items-center justify-between transition-colors ${
              payment.method === 'mobileMoney' 
                ? 'bg-blue-50 text-[rgb(0,172,238)] border-l-4 border-[rgb(0,172,238)]' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center">
              <Smartphone size={20} className="mr-3" />
              Pay with Mobile Money
            </div>
            <ChevronDown 
              size={20} 
              className={`transform transition-transform ${
                payment.method === 'mobileMoney' ? 'rotate-180' : ''
              }`}
            />
          </button>
          
          {/* Mobile Money Details */}
          {payment.method === 'mobileMoney' && (
            <div className="p-4 border-t border-gray-200 animate-in slide-in-from-top-2">
              {/* Provider Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Mobile Money Provider
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {MOBILE_MONEY_PROVIDERS.map(provider => (
                    <button
                        key={provider.id}
                        onClick={() => setPayment({ ...payment, provider })}
                        className={`p-3 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                        payment.provider?.id === provider.id
                            ? `${provider.colors.split(' ')[0]} border-current text-white`
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                    >
                        {/* Hardcode Smartphone icon since all providers use it */}
                        <Smartphone size={20} />
                        <span className="text-xs font-medium mt-2">{provider.name}</span>
                    </button>
                    ))}
                </div>
              </div>
              
              {/* Phone Number Input */}
              {payment.provider && (
                <div className="mb-6 animate-in fade-in duration-300">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter your {payment.provider.name} number
                  </label>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0">
                      <div className={`px-3 py-3 rounded-lg ${payment.provider.colors.split(' ')[0]} text-white font-bold`}>
                        +260
                      </div>
                    </div>
                    <input
                      type="tel"
                      value={payment.phoneNumber}
                      onChange={(e) => setPayment({ 
                        ...payment, 
                        phoneNumber: e.target.value.replace(/\D/g, '') 
                      })}
                      placeholder="97 XXX XXXX"
                      className="flex-grow border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[rgb(0,172,238)] focus:ring-2 focus:ring-blue-200"
                      maxLength={9}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Enter your mobile number registered with {payment.provider.name}
                  </p>
                </div>
              )}
              
              {/* Pay Now Button */}
              {payment.provider && payment.phoneNumber.length >= 9 && (
                <button
                  onClick={handleMobileMoneyPayment}
                  disabled={payment.isProcessing}
                  className="w-full bg-[rgb(0,172,238)] hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {payment.isProcessing ? (
                    <>
                      <Loader2 size={20} className="animate-spin mr-2" />
                      Processing Payment...
                    </>
                  ) : (
                    `Pay K${total} with ${payment.provider.name}`
                  )}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Card Payment Option */}
        <button 
          onClick={() => setPayment({ 
            ...payment, 
            method: 'card',
            provider: null 
          })}
          className={`w-full border p-4 rounded-xl font-bold flex items-center justify-center transition-colors ${
            payment.method === 'card'
              ? 'border-[rgb(0,172,238)] bg-blue-50 text-[rgb(0,172,238)]'
              : 'border-gray-300 text-gray-700 hover:border-gray-400'
          }`}
        >
          <CreditCard size={20} className="mr-3" />
          Pay with Card
        </button>
      </div>

      {/* Card Payment Details */}
      {payment.method === 'card' && (
        <div className="p-6 border border-gray-200 rounded-xl mb-8 animate-in slide-in-from-top-2">
          <h3 className="font-bold text-slate-900 mb-4">Card Details</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Card Number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[rgb(0,172,238)]"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="MM/YY"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[rgb(0,172,238)]"
              />
              <input
                type="text"
                placeholder="CVV"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[rgb(0,172,238)]"
              />
            </div>
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-colors">
              Pay K{total} with Card
            </button>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {payment.showQRCode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-900 flex items-center">
                  <QrCode size={24} className="mr-2 text-[rgb(0,172,238)]" />
                  Scan to Pay
                </h3>
                <button 
                  onClick={() => setPayment({ ...payment, showQRCode: false })}
                  className="text-gray-400 hover:text-slate-900 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Scan the QR code with your {payment.provider?.name} app to complete payment
              </p>
            </div>
            
            {/* QR Code Content */}
            <div className="p-6">
              <div className="bg-white p-8 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center">
                {/* Ticket Image */}
                <div className="mb-4 flex flex-col items-center">
                  <img
                    src="https://ik.imagekit.io/blnkvqsbl/Zambia_Daily_Mail_Bus_Ticket-1024.jpeg"
                    alt="Zambia Daily Mail Bus Ticket"
                    className="w-64 h-auto rounded-lg shadow-md border"
                  />
                  
                  <div className="mt-4 text-center">
                    <div className="text-2xl font-black text-slate-900">K{total}</div>
                    <div className="text-sm text-gray-500">Amount to Pay</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Info */}
      <div className="text-center text-sm text-gray-500">
        <p className="flex items-center justify-center">
          <Shield size={14} className="mr-1" />
          Your payment is secure and encrypted
        </p>
        <p className="mt-1">By continuing, you agree to our Terms & Conditions</p>
      </div>
    </div>
  );
};

export default Payment;
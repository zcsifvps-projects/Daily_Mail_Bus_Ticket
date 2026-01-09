import React, { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BusForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert('Enter your email');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Password reset link sent to your email (simulated).');
      navigate('/bus-signin');
    }, 1200);
  };

  const background =
    "url('https://res.cloudinary.com/dsztrq47q/image/upload/v1767794991/image_1_1767603404555_ygyjnb.png')";

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4"
      style={{ backgroundImage: background, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl px-8 py-10 rounded-2xl">
          <header className="text-center mb-6">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Reset Password</h1>
            <p className="mt-2 text-gray-500 font-medium">Enter your email and we'll send reset instructions.</p>
          </header>

          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-sm font-extrabold text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  disabled={loading}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-300 shadow-inner text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[rgb(0,172,238)]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[rgb(0,172,238)] text-white font-extrabold shadow-lg hover:brightness-110 transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </span>
              ) : (
                'Send reset link'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BusForgotPassword;

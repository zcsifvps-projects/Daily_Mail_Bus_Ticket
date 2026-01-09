import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';
import { useNavigate } from 'react-router-dom';

interface BusSignUpProps {
  onBack?: () => void;
}

const BusSignUp: React.FC<BusSignUpProps> = ({ onBack }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [retypePassword, setRetypePassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) return alert('You must agree to the terms & privacy policy.');
    (async () => {
      try {
        setLoading(true);
        await api.signup({ firstName, lastName, email, phone, password });
        alert('Account created successfully! Please sign in.');
        navigate('/bus-signin');
      } catch (err: any) {
        alert(err?.message || 'Signup failed');
      } finally {
        setLoading(false);
      }
    })();
  };

  const handleGoogleSignUp = () => {
    if (loading) return;
    // Placeholder — implement OAuth flow with backend
    (async () => {
      try {
        setLoading(true);
        // call backend endpoint if available
        await api.request('POST', '/auth/google', undefined, { auth: false });
        alert('Signed up with Google! Please sign in.');
        navigate('/bus-signin');
      } catch (err: any) {
        alert(err?.message || 'Google signup failed');
      } finally {
        setLoading(false);
      }
    })();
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
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Create Your Account</h1>
            <p className="mt-2 text-gray-500 font-medium">Start booking eBus tickets now.</p>
          </header>

          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="flex justify-center mb-2">
              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full max-w-xs inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-gray-300 bg-white hover:shadow-sm"
              >
                <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
                Continue with Google
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
              />
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
              />
            </div>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
            />

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
              />
              <input
                type="password"
                required
                value={retypePassword}
                onChange={(e) => setRetypePassword(e.target.value)}
                placeholder="Retype Password"
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-[rgb(0,172,238)]"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300"
              />
              I agree to the <span className="text-[rgb(0,172,238)] font-bold cursor-pointer">Terms & Privacy</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[rgb(0,172,238)] text-white font-extrabold shadow-lg hover:brightness-110 transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Creating Account...
                </span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/bus-signin')}
              className="text-[rgb(0,172,238)] font-bold hover:underline"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusSignUp;

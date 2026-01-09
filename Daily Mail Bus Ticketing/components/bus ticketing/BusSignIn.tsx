// components/bus ticketing/BusSignIn.tsx
import React, { useState } from 'react';
import { Mail, Loader2, Bus } from 'lucide-react';
import api, { setToken } from '../../lib/api';
import { useNavigate } from 'react-router-dom';

interface BusSignInProps {
  onBack: () => void;
  onSignIn: () => void;
}

const BusSignIn: React.FC<BusSignInProps> = ({ onBack, onSignIn }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Sign In state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    (async () => {
      try {
        setLoading(true);
        const res = await api.login(email, password);
        if (res?.token) {
          setToken(res.token);
          onSignIn();
          navigate('/bus-dashboard');
        } else {
          alert('Login succeeded but no token returned');
        }
      } catch (err: any) {
        alert(err?.message || 'Login failed');
      } finally {
        setLoading(false);
      }
    })();
  };

  const handleGoogleSignIn = () => {
    if (loading) return;
    // For production, wire real OAuth here. For now try to call /auth/google (placeholder)
    (async () => {
      try {
        setLoading(true);
        // This endpoint likely won't exist; keep as example
        const res = await api.request<any>('POST', '/auth/google', undefined, { auth: false });
        if (res?.token) {
          setToken(res.token);
          onSignIn();
          navigate('/bus-dashboard');
        } else {
          alert('Google sign-in placeholder — implement OAuth on backend');
        }
      } catch (err: any) {
        alert(err?.message || 'Google sign-in failed');
      } finally {
        setLoading(false);
      }
    })();
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4"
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
      <div className="relative z-10 w-full max-w-md space-y-6">
        {/* Back */}
       

        {/* Card */}
        <div className="bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl px-8 py-10 rounded-2xl">
          {/* Sign In header and form (signup moved to BusSignUp) */}
          <header className="text-center mb-8">
            <Bus size={32} className="mx-auto text-[rgb(0,172,238)] mb-2" />
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Sign in</h1>
            <p className="mt-2 text-gray-500 font-medium">Access your tickets and manage bookings.</p>
          </header>

          <div className="flex justify-center mb-3">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full max-w-xs inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-gray-300 bg-white hover:shadow-sm"
            >
              <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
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

            <div>
              <label className="block text-sm font-extrabold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                disabled={loading}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-inner focus:outline-none focus:ring-2 focus:ring-[rgb(0,172,238)]"
              />
            </div>

            <div className="text-right mt-1">
              <button
                type="button"
                onClick={() => navigate('/bus-forgot')}
                className="text-sm text-[rgb(0,172,238)] font-medium hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[rgb(0,172,238)] text-white font-extrabold shadow-lg hover:brightness-110 transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Signing In...
                </span>
              ) : (
                'Continue'
              )}
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <button onClick={() => navigate('/bus-signup')} className="text-[rgb(0,172,238)] font-bold hover:underline">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusSignIn;

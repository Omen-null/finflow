import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, AlertCircle, ShieldCheck, TrendingUp, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// Beautiful brand logo for auth page
const AuthLogo = () => (
  <div className="flex items-center justify-center gap-3 mb-2">
    <div className="w-12 h-12 rounded-2xl bg-[#0F0E0D] dark:bg-[#FBF9F6] flex items-center justify-center shadow-sidebar-link">
      <TrendingUp className="w-6 h-6 text-[#FBF9F6] dark:text-[#0F0E0D]" strokeWidth={2.5} />
    </div>
    <div>
      <span className="text-2xl font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6] tracking-tight block leading-none">
        FinFlow
      </span>
      <span className="label-xs leading-none block mt-0.5">Financial Ledger</span>
    </div>
  </div>
);

export const AuthPage = () => {
  const { login, register } = useAuth();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
    } catch (err) {
      setError(err.message || 'Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0EA] dark:bg-[#111111] flex items-center justify-center p-4">
      <div className="w-full max-w-sm animate-fade-in">
        {/* Brand Logo Header */}
        <div className="text-center mb-8">
          <AuthLogo />
          <p className="text-xs text-[#9B9289] font-medium mt-2 leading-relaxed">
            {mode === 'login'
              ? 'Sign in to access your personal financial ledger.'
              : 'Create a local persistent financial ledger account.'}
          </p>
        </div>

        {/* Card Container */}
        <div className="lustre-card p-6 space-y-5">
          {/* Tab Switcher (Sign In / Register) */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5F0EA] dark:bg-[#222222] rounded-2xl border border-transparent dark:border-white/5">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`py-2.5 text-xs font-extrabold rounded-xl transition-all duration-150 ${
                mode === 'login'
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sm'
                  : 'text-[#9B9289] hover:text-[#3A3630] dark:hover:text-[#FBF9F6]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`py-2.5 text-xs font-extrabold rounded-xl transition-all duration-150 ${
                mode === 'register'
                  ? 'bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] shadow-sm'
                  : 'text-[#9B9289] hover:text-[#3A3630] dark:hover:text-[#FBF9F6]'
              }`}
            >
              Register
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 flex items-center gap-2.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                    <User className="w-4.5 h-4.5" strokeWidth={2} />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Silva"
                    required
                    className="w-full pl-11 pr-4 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] placeholder-[#9B9289] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Email Address
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                  <Mail className="w-4.5 h-4.5" strokeWidth={2} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  required
                  className="w-full pl-11 pr-4 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] placeholder-[#9B9289] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Password
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                  <Lock className="w-4.5 h-4.5" strokeWidth={2} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                  className="w-full pl-11 pr-10 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] placeholder-[#9B9289] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={2} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-2.5 text-xs font-extrabold mt-2 shadow-sidebar-link disabled:opacity-50"
            >
              {loading ? (
                <span>Loading...</span>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Security badge footer */}
          <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#9B9289] border-t border-[#E8E2DA]/60 dark:border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Encrypted Local Storage • 100% Offline Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

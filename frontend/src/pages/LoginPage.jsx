import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Validation States
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [expiredMsg, setExpiredMsg] = useState(false);

  // Check if session has expired
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('expired') === 'true') {
      setExpiredMsg(true);
    }
  }, [location]);

  // If already authenticated, redirect immediately
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const validate = () => {
    const errors = {};
    if (!email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setExpiredMsg(false);
    
    if (!validate()) return;

    setLoading(true);
    try {
      await login(email, password);
      // Success: Redirect will trigger via the useEffect hook observing `isAuthenticated`
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.data && error.response.data.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError('Invalid credentials. Please verify your email and password.');
      }
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-10 relative">
      
      {/* Background blobs */}
      <div className="glow-blur-purple top-1/4 left-1/3 animate-pulse-slow"></div>
      <div className="glow-blur-blue bottom-1/4 right-1/3"></div>

      <div className="w-full max-w-md glass-card p-8 rounded-3xl border border-white/10 z-10">
        
        {/* Form Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400 text-sm">Enter your details to access your dashboard</p>
        </div>

        {/* Info alerts */}
        {expiredMsg && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>Session expired. Please log in again to continue.</span>
          </div>
        )}

        {apiError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2 animate-shake">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Email Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="email"
                placeholder="developer@prepai.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.email ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.email && <span className="text-xs text-rose-400 font-medium">{formErrors.email}</span>}
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.password ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.password && <span className="text-xs text-rose-400 font-medium">{formErrors.password}</span>}
          </div>

          {/* Submit */}
          <button 
            type="submit"
            disabled={loading}
            className="btn-shimmer w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple py-3.5 rounded-xl font-bold hover:opacity-95 transition-all text-sm disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Sign In
              </>
            )}
          </button>

        </form>

        {/* Footer Link */}
        <div className="text-center mt-8 text-sm text-slate-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-purple hover:underline font-semibold">
            Create Account
          </Link>
        </div>

      </div>

    </div>
  );
};
export default LoginPage;

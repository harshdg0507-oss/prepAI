import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { User, Mail, Lock, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';

export const RegisterPage = () => {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Validation & Loading States
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validate = () => {
    const errors = {};
    if (!name.trim()) {
      errors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccess(false);

    if (!validate()) return;

    setLoading(true);
    try {
      await register(name, email, password);
      setSuccess(true);
      setLoading(false);
      // Wait 2.5 seconds, then route to login
      setTimeout(() => {
        navigate('/login');
      }, 2500);
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.data && error.response.data.message) {
        setApiError(error.response.data.message);
      } else if (error.response && error.response.data && error.response.data.errors) {
        // Validation errors returned from backend
        const fieldErrors = error.response.data.errors;
        const firstErrorKey = Object.keys(fieldErrors)[0];
        setApiError(`${firstErrorKey}: ${fieldErrors[firstErrorKey]}`);
      } else {
        setApiError('Registration failed. The email address might already be registered.');
      }
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-10 relative">
      
      {/* Background blobs */}
      <div className="glow-blur-purple top-1/4 left-1/4 animate-pulse-slow"></div>
      <div className="glow-blur-blue bottom-1/4 right-1/4"></div>

      <div className="w-full max-w-md glass-card p-8 rounded-3xl border border-white/10 z-10">
        
        {/* Form Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white mb-2">Create Account</h2>
          <p className="text-slate-400 text-sm">Join PrepAI and elevate your interview confidence</p>
        </div>

        {/* Success Alert */}
        {success && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Registration successful! Redirecting to login...</span>
          </div>
        )}

        {/* API Error Alert */}
        {apiError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Full Name Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-300">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={success}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.name ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.name && <span className="text-xs text-rose-400 font-medium">{formErrors.name}</span>}
          </div>

          {/* Email Address Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="email"
                placeholder="john.doe@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={success}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.email ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.email && <span className="text-xs text-rose-400 font-medium">{formErrors.email}</span>}
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-300">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={success}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.password ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.password && <span className="text-xs text-rose-400 font-medium">{formErrors.password}</span>}
          </div>

          {/* Confirm Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-300">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={success}
                className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                  formErrors.confirmPassword ? 'border-rose-500/50 focus:border-rose-500' : ''
                }`}
              />
            </div>
            {formErrors.confirmPassword && <span className="text-xs text-rose-400 font-medium">{formErrors.confirmPassword}</span>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading || success}
            className="btn-shimmer w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple py-3.5 rounded-xl font-bold hover:opacity-95 transition-all text-sm disabled:opacity-50 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Register Account
              </>
            )}
          </button>

        </form>

        {/* Footer link */}
        <div className="text-center mt-6 text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-purple hover:underline font-semibold">
            Sign In
          </Link>
        </div>

      </div>

    </div>
  );
};
export default RegisterPage;

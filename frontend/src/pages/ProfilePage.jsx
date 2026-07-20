import React, { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { User, Mail, Shield, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();

  // Form input states
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  // Operation States
  const [formErrors, setFormErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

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
      await updateProfile(name, email);
      setSuccess(true);
      setLoading(false);
      // Clear success notification after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.data && error.response.data.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError('Profile update failed. The email address might already be in use.');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in relative">
      
      {/* Page Title */}
      <div>
        <h2 className="text-3xl font-extrabold text-white">Account Settings</h2>
        <p className="text-slate-400 text-sm mt-1">Manage your PrepAI profile and account details</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Side: Informational Widget */}
        <div className="md:col-span-1 glass-card p-6 rounded-3xl h-fit border border-white/5 bg-brand-card">
          <div className="flex flex-col items-center gap-4 text-center">
            
            {/* Avatar Circle */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center text-white text-3xl font-extrabold shadow-glow-purple">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>

            <div>
              <h3 className="text-lg font-bold text-white leading-tight">{user?.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
            </div>

            <div className="w-full border-t border-white/5 my-2"></div>

            <div className="flex items-center gap-2 text-xs text-brand-blue font-semibold bg-brand-blue/10 border border-brand-blue/20 px-3 py-1 rounded-full">
              <Shield className="w-3.5 h-3.5" />
              Role: {user?.role || 'USER'}
            </div>

          </div>
        </div>

        {/* Right Side: Editable Settings Form */}
        <div className="md:col-span-2 glass-card p-6 md:p-8 rounded-3xl border border-white/10">
          
          <h3 className="text-lg font-bold text-white mb-6">Profile Information</h3>

          {/* Success Notification */}
          {success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>Profile details updated successfully!</span>
            </div>
          )}

          {/* Error Notification */}
          {apiError && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Full Name Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                <input 
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                    formErrors.name ? 'border-rose-500/50 focus:border-rose-500' : ''
                  }`}
                />
              </div>
              {formErrors.name && <span className="text-xs text-rose-400 font-medium">{formErrors.name}</span>}
            </div>

            {/* Email Address Field */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                <input 
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl glass-input text-slate-200 text-sm ${
                    formErrors.email ? 'border-rose-500/50 focus:border-rose-500' : ''
                  }`}
                />
              </div>
              {formErrors.email && <span className="text-xs text-rose-400 font-medium">{formErrors.email}</span>}
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={loading}
              className="btn-shimmer flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple px-6 py-3 rounded-xl font-bold hover:opacity-95 transition-all text-sm disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};
export default ProfilePage;

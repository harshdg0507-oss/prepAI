import React from 'react';
import { User, Mail, Shield, CalendarCheck } from 'lucide-react';

export const ProfileCard = ({ user }) => {
  const formatJoinedDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="glass-card p-6 rounded-3xl relative overflow-hidden flex flex-col gap-6 h-full">
      <div className="flex items-center gap-4">
        {/* Profile Avatar Placeholder */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center text-white text-xl font-bold shadow-glow-purple">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>
        <div>
          <h3 className="text-lg font-bold text-white leading-tight">{user?.name}</h3>
          <span className="text-xs text-brand-purple font-semibold bg-brand-purple/10 border border-brand-purple/20 px-2.5 py-0.5 rounded-full mt-1.5 inline-block">
            {user?.role === 'ADMIN' ? 'Platform Administrator' : 'Interview Candidate'}
          </span>
        </div>
      </div>

      <hr className="border-white/5" />

      <div className="space-y-4">
        
        {/* Email Row */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5 text-slate-400">
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Email Address</div>
            <div className="text-sm font-medium text-slate-300 break-all">{user?.email}</div>
          </div>
        </div>

        {/* Role Access Row */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5 text-slate-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Role Access Tier</div>
            <div className="text-sm font-medium text-slate-300">{user?.role || 'USER'}</div>
          </div>
        </div>

        {/* Account Created Row */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5 text-slate-400">
            <CalendarCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Member Since</div>
            <div className="text-sm font-medium text-slate-300">{formatJoinedDate(user?.createdAt)}</div>
          </div>
        </div>

      </div>
    </div>
  );
};
export default ProfileCard;

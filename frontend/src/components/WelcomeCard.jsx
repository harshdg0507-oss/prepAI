import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';

export const WelcomeCard = ({ name }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden border border-brand-purple/20 bg-gradient-to-r from-brand-card to-brand-purple/5 shadow-glass-purple">
      {/* Background glow overlay */}
      <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-br from-brand-purple/20 to-transparent rounded-full filter blur-xl pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Interview Preparation Portal Active
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            {getGreeting()}, <span className="bg-gradient-to-r from-white to-brand-purple bg-clip-text text-transparent">{name}</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
            Welcome to PrepAI. Milestone 1 is active. Your dashboard is synchronized with your profile details. Complete mock preparations in subsequent milestones!
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl w-fit self-start md:self-center">
          <div className="p-2 rounded-xl bg-brand-purple/10 text-brand-purple">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Current Date</div>
            <div className="text-xs md:text-sm font-semibold text-slate-200">{formatDate()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default WelcomeCard;

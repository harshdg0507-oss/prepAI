import React from 'react';

export const QuickStatsCard = ({ title, value, icon: Icon, description, trendColor = 'text-brand-purple' }) => {
  return (
    <div className="glass-card p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between h-full border border-white/5 bg-brand-card hover:border-brand-purple/20 transition-all duration-300">
      
      <div className="flex justify-between items-start gap-4 mb-4">
        <div>
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">
            {title}
          </span>
          <span className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
            {value}
          </span>
        </div>
        <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${trendColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="text-xs text-slate-400 font-medium">
        {description}
      </div>

    </div>
  );
};
export default QuickStatsCard;

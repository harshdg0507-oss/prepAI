import React from 'react';
import { Sparkles, MessageSquareCode, FileUp, BarChart4 } from 'lucide-react';

export const UpcomingFeaturesCard = () => {
  const features = [
    {
      title: 'AI Mock Interviewer',
      description: 'Engage in conversational speech-to-text behavioral and technical interviews. Adaptive questions generated dynamically by AI agents.',
      icon: MessageSquareCode,
      tag: 'Milestone 2',
      color: 'from-brand-purple/20 to-transparent border-brand-purple/20',
    },
    {
      title: 'Smart Resume Tailoring',
      description: 'Upload your CV and parse it against targeted job descriptions. Receive optimized bullet points and ATS score alignments instantly.',
      icon: FileUp,
      tag: 'Milestone 2',
      color: 'from-brand-blue/20 to-transparent border-brand-blue/20',
    },
    {
      title: 'Real-Time Articulation Feedback',
      description: 'Receive quantitative metrics on answer correctness, structured frameworks (STAR method), filler word counts, and tone analysis.',
      icon: BarChart4,
      tag: 'Milestone 2',
      color: 'from-brand-indigo/20 to-transparent border-brand-indigo/20',
    },
  ];

  return (
    <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden flex flex-col gap-6">
      
      <div>
        <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
          Upcoming Feature Pipeline
        </h3>
        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
          Preview of smart agents and analysis tools being developed for Milestone 2.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className={`p-5 rounded-2xl bg-gradient-to-b ${feature.color} border flex flex-col justify-between gap-4 hover:scale-[1.02] transition-all duration-300`}
            >
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-white/5 text-slate-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded-full bg-white/5 uppercase tracking-wider">
                    {feature.tag}
                  </span>
                </div>
                <h4 className="font-bold text-white text-sm md:text-base mb-1">{feature.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
              
              <div className="text-[10px] text-brand-purple font-semibold uppercase tracking-wider cursor-default">
                Development in progress &rarr;
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
export default UpcomingFeaturesCard;

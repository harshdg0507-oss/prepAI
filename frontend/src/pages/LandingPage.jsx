import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, ShieldCheck, Cpu, Target, Sparkles, Star } from 'lucide-react';
import useAuth from '../hooks/useAuth';

export const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative overflow-hidden min-h-[80vh] flex flex-col justify-center">
      
      {/* Hero Section */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-8 pb-20">
        
        {/* Left Side Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-semibold self-center lg:self-start mb-2 animate-pulse-slow">
            <Sparkles className="w-4 h-4" />
            Milestone 1 Active: Secure Authentication System
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Supercharge Your <br/>
            <span className="bg-gradient-to-r from-brand-purple via-brand-indigo to-brand-blue bg-clip-text text-transparent">
              Interview Prep
            </span> <br/>
            With Smart AI Agents
          </h1>

          <p className="text-slate-400 md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            Rehearse mock sessions tailored to specific job specifications. Secure your profile, manage resume layouts, and receive instantaneous performance analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="btn-shimmer flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple px-8 py-3.5 rounded-xl font-bold hover:opacity-95 transition-all text-base"
              >
                Go to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <>
                <Link 
                  to="/register" 
                  className="btn-shimmer flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple px-8 py-3.5 rounded-xl font-bold hover:opacity-95 transition-all text-base"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/login" 
                  className="flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 px-8 py-3.5 rounded-xl font-semibold transition-all text-base"
                >
                  Log In
                </Link>
              </>
            )}
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-6 text-sm text-slate-500">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span>Trusted by thousands of software developers.</span>
          </div>

        </div>

        {/* Right Side Visuals (Glass Card Stack) */}
        <div className="relative flex justify-center lg:justify-end animate-float">
          
          {/* Main Visual Glass Card */}
          <div className="w-full max-w-md glass-card p-8 rounded-3xl border border-white/10 relative z-20 shadow-glass-purple">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-xs text-slate-500 font-mono">prep-ai-agent.v1</span>
            </div>

            <div className="space-y-6">
              {/* Card Row 1 */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/20 transition-all">
                <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Stateless Security</h4>
                  <p className="text-xs text-slate-400">Spring Security + JWT token auth manages stateless profile operations securely.</p>
                </div>
              </div>

              {/* Card Row 2 */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/20 transition-all">
                <div className="p-3 rounded-xl bg-brand-blue/10 text-brand-blue">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Granular Control</h4>
                  <p className="text-xs text-slate-400">Role-based routes distinguish between ADMINISTRATOR actions and normal USER tasks.</p>
                </div>
              </div>

              {/* Card Row 3 */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/20 transition-all">
                <div className="p-3 rounded-xl bg-brand-indigo/10 text-brand-indigo">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Tailored Feedback</h4>
                  <p className="text-xs text-slate-400">Live profiling helps customize subsequent milestones like AI mockup engines.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Underlay glow blocks */}
          <div className="absolute top-[10%] left-[15%] w-72 h-72 rounded-full bg-brand-purple/20 filter blur-3xl z-0 animate-pulse-slow"></div>
          <div className="absolute bottom-[10%] right-[10%] w-72 h-72 rounded-full bg-brand-blue/15 filter blur-3xl z-0"></div>

        </div>

      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 border-t border-white/5 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Features Engineered for Excellence</h2>
          <p className="text-slate-400">Milestone 1 sets a concrete baseline for the platform's security and session orchestration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple w-fit">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">BCrypt Encryption</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Passwords are salted and hashed using BCrypt. No raw passwords ever cross network routes, guaranteeing robust account security.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 rounded-xl bg-brand-blue/10 text-brand-blue w-fit">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Token Authorization</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Upon login, tokens are minted dynamically. All requests are authenticated statelessly through HTTP request interceptors.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col gap-4">
            <div className="p-3 rounded-xl bg-brand-indigo/10 text-brand-indigo w-fit">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Interactive Client State</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              A comprehensive React context governs session structures, allowing profile data changes to update components in real-time.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
export default LandingPage;

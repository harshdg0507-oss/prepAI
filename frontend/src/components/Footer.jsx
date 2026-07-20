import React from 'react';
import { BrainCircuit, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-dark/80 border-t border-white/5 py-12 px-6 md:px-12 backdrop-blur-md">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-brand-purple to-brand-blue text-white">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">PrepAI</span>
          </div>
          <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">
            PrepAI is an intelligent, AI-powered platform designed to optimize your interview journey. Streamline resume formatting, rehearse with customized AI agent mock trials, and land your dream role.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-slate-200 font-semibold mb-4 tracking-wider uppercase text-xs">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-white transition-colors">AI Mock Interviews</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Resume Tailoring</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Performance Insights</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Pricing Options</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-slate-200 font-semibold mb-4 tracking-wider uppercase text-xs">Legal</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cookie Configurations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Security Standings</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} PrepAI Corporation. All rights reserved.</p>
        <p>Built with ❤️ for candidate success.</p>
      </div>
    </footer>
  );
};
export default Footer;

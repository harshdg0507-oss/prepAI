import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Menu, X, LogOut, User, LayoutDashboard, BrainCircuit } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-x-0 border-t-0 border-b border-white/5 py-4 px-6 md:px-12 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue text-white shadow-glow-purple group-hover:scale-105 transition-all">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-brand-purple bg-clip-text text-transparent">
            PrepAI
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {isAuthenticated ? (
            <>
              <Link 
                to="/dashboard" 
                className={`flex items-center gap-2 font-medium transition-all ${
                  isActive('/dashboard') ? 'text-brand-purple' : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link 
                to="/profile" 
                className={`flex items-center gap-2 font-medium transition-all ${
                  isActive('/profile') ? 'text-brand-purple' : 'text-slate-300 hover:text-white'
                }`}
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
            </>
          ) : (
            <>
              <a href="#features" className="text-slate-300 hover:text-white font-medium transition-all">Features</a>
              <a href="#about" className="text-slate-300 hover:text-white font-medium transition-all">About</a>
            </>
          )}
        </div>

        {/* Desktop CTA / User Widget */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                Hi, <span className="font-semibold text-slate-200">{user?.name}</span>
              </span>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-4 py-2 rounded-xl transition-all font-semibold"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-slate-300 hover:text-white font-semibold transition-all"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="btn-shimmer bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-glow-purple px-5 py-2.5 rounded-xl font-bold hover:opacity-90 transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 glass-card p-6 rounded-2xl flex flex-col gap-4 border border-white/10 animate-fade-in">
          {isAuthenticated ? (
            <>
              <Link 
                to="/dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 font-medium text-slate-300 hover:text-white py-2"
              >
                <LayoutDashboard className="w-5 h-5 text-brand-purple" />
                Dashboard
              </Link>
              <Link 
                to="/profile" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 font-medium text-slate-300 hover:text-white py-2"
              >
                <User className="w-5 h-5 text-brand-blue" />
                Profile
              </Link>
              <hr className="border-white/5 my-2" />
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-3 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/10 w-full text-left py-2.5 px-4 rounded-xl font-semibold transition-all"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </>
          ) : (
            <>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-white py-2">Features</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-white py-2">About</a>
              <hr className="border-white/5 my-2" />
              <Link 
                to="/login" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-center text-slate-300 hover:text-white py-2 font-semibold"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-center bg-gradient-to-r from-brand-purple to-brand-blue text-white py-2.5 rounded-xl font-bold shadow-glow-purple"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
export default Navbar;

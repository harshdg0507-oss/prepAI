import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-brand-dark text-slate-100 relative">
      {/* Global Background Glow Layers */}
      <div className="glow-blur-purple top-[10%] -left-[10%] animate-pulse-slow"></div>
      <div className="glow-blur-blue top-[50%] -right-[15%]"></div>
      <div className="glow-blur-purple bottom-[10%] left-[20%] animate-pulse-slow"></div>

      {/* Main UI Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 md:px-8 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
export default MainLayout;

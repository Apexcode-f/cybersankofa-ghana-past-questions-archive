import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Menu, Clock } from 'lucide-react';
export function RetroLayout({ children }: { children: React.ReactNode }) {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="relative min-h-screen w-full bg-[#000033] overflow-hidden flex flex-col font-pixel">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />
      {/* Desktop Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#39FF14 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} 
      />
      {/* Main content area */}
      <main className="flex-1 overflow-auto relative z-10 p-4 md:p-8">
        {children}
      </main>
      {/* Retro Taskbar */}
      <footer className="h-12 bg-retro-gray border-t-2 border-white flex items-center px-2 z-20 shadow-[0_-2px_0px_rgba(0,0,0,1)]">
        <button className="retro-btn flex items-center gap-2 h-9 mr-2 px-3 hover:bg-gray-300">
          <Monitor className="w-4 h-4" />
          <span className="font-bold text-sm">START</span>
        </button>
        <div className="flex-1 flex gap-2 overflow-x-auto">
          <Link to="/" className="retro-btn h-9 flex items-center text-xs whitespace-nowrap">Desktop</Link>
          <Link to="/browse/JHS" className="retro-btn h-9 flex items-center text-xs whitespace-nowrap">JHS Library</Link>
          <Link to="/browse/SHS" className="retro-btn h-9 flex items-center text-xs whitespace-nowrap">SHS Library</Link>
        </div>
        <div className="retro-inset px-3 h-9 flex items-center gap-2 text-black text-sm ml-auto">
          <Clock className="w-3 h-3" />
          <span>{time}</span>
        </div>
      </footer>
    </div>
  );
}
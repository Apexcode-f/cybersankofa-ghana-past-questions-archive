import React from 'react';
import { Link } from 'react-router-dom';
import { RetroLayout } from '@/components/retro/RetroLayout';
import { RetroWindow } from '@/components/retro/RetroWindow';
import { Library, Info, Mail, Github, ExternalLink } from 'lucide-react';
export function HomePage() {
  const DesktopIcon = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link to={to} className="flex flex-col items-center gap-1 group w-20 text-center">
      <div className="p-3 group-hover:bg-retro-blue/20 rounded-sm">
        <Icon className="w-10 h-10 text-neon-green" />
      </div>
      <span className="text-xs bg-black/50 px-1 text-white group-hover:bg-retro-blue group-hover:text-white">
        {label}
      </span>
    </Link>
  );
  return (
    <RetroLayout>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-8 h-full items-start">
        <DesktopIcon to="/browse/JHS" icon={Library} label="JHS Library" />
        <DesktopIcon to="/browse/SHS" icon={Library} label="SHS Library" />
        <DesktopIcon to="/" icon={Info} label="About.exe" />
        <DesktopIcon to="/" icon={Mail} label="Contact" />
        {/* Welcome Window */}
        <div className="col-span-full md:col-span-3 mt-8">
          <RetroWindow title="CyberSankofa_v1.0.txt">
            <div className="space-y-4 font-pixel">
              <h1 className="text-2xl font-bold text-retro-blue underline">Welcome to CyberSankofa!</h1>
              <div className="marquee-container bg-black text-neon-green py-1">
                <p className="marquee-text text-lg">
                  *** LATEST UPDATES: 2023 BECE MATHEMATICS ADDED *** WASSCE SCIENCE PREP LOADED *** NEW SYSTEM UPDATE READY ***
                </p>
              </div>
              <p>Ghana's premiere digital archive for Junior and Senior High School past questions.</p>
              <p>Browse through subjects and years to prepare for your final examinations with the speed of light.</p>
              <div className="border-t border-gray-300 pt-4 flex gap-4">
                <a href="#" className="flex items-center gap-1 text-xs text-blue-800 hover:underline">
                  <Github className="w-3 h-3" /> Source
                </a>
                <a href="#" className="flex items-center gap-1 text-xs text-blue-800 hover:underline">
                  <ExternalLink className="w-3 h-3" /> WAEC Portal
                </a>
              </div>
            </div>
          </RetroWindow>
        </div>
        {/* System Info Window */}
        <div className="col-span-full md:col-span-2 mt-8 md:ml-4">
          <RetroWindow title="System_Status.sys" icon={<Info className="w-3 h-3" />}>
            <div className="text-xs space-y-2">
              <div className="flex justify-between">
                <span>CPU:</span>
                <span className="text-retro-blue">CYBER-SANKOFA-8086</span>
              </div>
              <div className="flex justify-between">
                <span>Memory:</span>
                <span className="text-retro-blue">640 KB OK</span>
              </div>
              <div className="flex justify-between">
                <span>Network:</span>
                <span className="text-green-600">CONNECTED</span>
              </div>
              <div className="mt-4 bg-gray-200 h-4 border border-gray-400 relative">
                <div className="bg-retro-blue h-full w-[85%] animate-pulse" />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white">85% Loaded</span>
              </div>
            </div>
          </RetroWindow>
        </div>
      </div>
    </RetroLayout>
  );
}
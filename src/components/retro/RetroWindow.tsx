import React from 'react';
import { X, Minus, Square } from 'lucide-react';
import { cn } from '@/lib/utils';
interface RetroWindowProps {
  title: string;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}
export function RetroWindow({ title, onClose, children, className, icon }: RetroWindowProps) {
  return (
    <div className={cn("retro-window flex flex-col min-w-[300px]", className)}>
      {/* Title Bar */}
      <div className="bg-retro-blue px-2 py-1 flex items-center justify-between text-white select-none">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-bold truncate">{title}</span>
        </div>
        <div className="flex gap-1">
          <button className="retro-btn p-0 w-5 h-5 flex items-center justify-center text-black">
            <Minus className="w-3 h-3" />
          </button>
          <button className="retro-btn p-0 w-5 h-5 flex items-center justify-center text-black">
            <Square className="w-3 h-3" />
          </button>
          <button onClick={onClose} className="retro-btn p-0 w-5 h-5 flex items-center justify-center text-black">
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
      {/* Menu Bar (Standard Window Style) */}
      <div className="bg-retro-gray border-b border-gray-600 px-2 py-1 flex gap-4 text-black text-xs">
        <span className="hover:underline cursor-pointer">File</span>
        <span className="hover:underline cursor-pointer">Edit</span>
        <span className="hover:underline cursor-pointer">View</span>
        <span className="hover:underline cursor-pointer">Help</span>
      </div>
      {/* Window Body */}
      <div className="flex-1 bg-white p-4 text-black overflow-auto">
        {children}
      </div>
    </div>
  );
}
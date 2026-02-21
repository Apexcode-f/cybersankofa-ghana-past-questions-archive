import React from 'react';
import { cn } from '@/lib/utils';
interface RetroCardProps {
  children: React.ReactNode;
  variant?: 'outset' | 'inset';
  className?: string;
  onClick?: () => void;
}
export function RetroCard({ children, variant = 'outset', className, onClick }: RetroCardProps) {
  const styles = variant === 'outset' 
    ? "bg-retro-gray border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black"
    : "retro-inset";
  return (
    <div 
      onClick={onClick}
      className={cn(
        styles, 
        "p-4 transition-transform active:scale-95", 
        onClick ? "cursor-pointer hover:bg-gray-200" : "",
        className
      )}
    >
      {children}
    </div>
  );
}
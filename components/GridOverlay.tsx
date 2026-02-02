
import React from 'react';
import { GRID_MODES } from '../constants';

interface GridOverlayProps {
  mode: string;
}

export const GridOverlay: React.FC<GridOverlayProps> = ({ mode }) => {
  if (mode === GRID_MODES.NONE) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden opacity-30">
      {mode === GRID_MODES.RULE_OF_THIRDS && (
        <>
          <div className="absolute top-1/3 w-full border-t border-white" />
          <div className="absolute top-2/3 w-full border-t border-white" />
          <div className="absolute left-1/3 h-full border-l border-white" />
          <div className="absolute left-2/3 h-full border-l border-white" />
        </>
      )}

      {mode === GRID_MODES.CENTER_CROSS && (
        <>
          <div className="absolute top-1/2 w-full border-t border-white" />
          <div className="absolute left-1/2 h-full border-l border-white" />
        </>
      )}

      {mode === GRID_MODES.FIBONACCI && (
        <div className="absolute inset-0 border border-white">
          <svg viewBox="0 0 100 160" className="w-full h-full" preserveAspectRatio="none">
             {/* Approximate Fibonacci Spiral/Grid */}
             <path d="M 0 160 Q 100 160 100 60 Q 100 0 38 0 Q 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5" />
             <line x1="61.8" y1="0" x2="61.8" y2="160" stroke="white" strokeWidth="0.2" />
             <line x1="0" y1="98.8" x2="100" y2="98.8" stroke="white" strokeWidth="0.2" />
          </svg>
        </div>
      )}
    </div>
  );
};

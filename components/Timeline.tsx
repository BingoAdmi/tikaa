
import React from 'react';
import { Layer, LayerType } from '../types';

interface TimelineProps {
  layers: Layer[];
  currentTime: number;
  totalDuration: number;
  onSeek: (time: number) => void;
  onLayerSelect: (id: string) => void;
  selectedLayerId: string | null;
}

export const Timeline: React.FC<TimelineProps> = ({ 
  layers, 
  currentTime, 
  totalDuration, 
  onSeek,
  onLayerSelect,
  selectedLayerId 
}) => {
  const scale = 20; // pixels per second

  return (
    <div className="h-full flex flex-col pro-timeline border-t border-zinc-800">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-900 bg-zinc-900/50">
        <div className="flex space-x-4 items-center">
            <span className="text-xs font-mono text-zinc-400">
                {currentTime.toFixed(2)}s / {totalDuration.toFixed(0)}s
            </span>
        </div>
        <div className="flex space-x-2">
            <button className="text-[10px] uppercase tracking-wider text-zinc-500 hover:text-white transition">Dividir</button>
            <button className="text-[10px] uppercase tracking-wider text-zinc-500 hover:text-white transition">Borrar</button>
        </div>
      </div>

      <div 
        className="flex-1 overflow-x-auto overflow-y-auto scrollbar-hide relative bg-zinc-950/30"
        onScroll={(e) => {
          // Sync scroll logic if needed
        }}
      >
        {/* Playhead */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-50 pointer-events-none"
          style={{ left: currentTime * scale + 'px' }}
        />

        {/* Tracks Area */}
        <div className="min-w-full" style={{ width: totalDuration * scale + 200 + 'px' }}>
          {/* Time Ruler */}
          <div className="h-6 w-full border-b border-zinc-800 flex items-end">
            {Array.from({ length: Math.ceil(totalDuration) + 1 }).map((_, i) => (
              <div 
                key={i} 
                className="flex-shrink-0 border-l border-zinc-700 h-2 relative" 
                style={{ width: scale + 'px' }}
              >
                <span className="absolute -top-4 left-1 text-[8px] text-zinc-500">{i}s</span>
              </div>
            ))}
          </div>

          {/* Layers */}
          <div className="space-y-1 p-2">
            {layers.map((layer) => (
              <div 
                key={layer.id}
                onClick={() => onLayerSelect(layer.id)}
                className={`relative h-8 rounded group cursor-pointer transition-all ${
                  selectedLayerId === layer.id ? 'ring-2 ring-white z-10' : 'bg-zinc-800/50 hover:bg-zinc-700/50'
                }`}
                style={{
                  left: layer.startTime * scale + 'px',
                  width: layer.duration * scale + 'px',
                }}
              >
                <div className={`absolute inset-0 opacity-20 rounded ${
                  layer.type === LayerType.VIDEO ? 'bg-blue-500' : 
                  layer.type === LayerType.TEXT ? 'bg-yellow-500' :
                  layer.type === LayerType.AUDIO ? 'bg-green-500' : 'bg-purple-500'
                }`} />
                <div className="px-2 h-full flex items-center">
                  <span className="text-[10px] truncate text-zinc-300 font-medium">
                    {layer.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

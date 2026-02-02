
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Timeline } from './components/Timeline';
import { GridOverlay } from './components/GridOverlay';
import { Icons, FONTS, GRID_MODES, COLORS } from './constants';
import { Layer, LayerType, TextLayer, MediaLayer, AudioLayer } from './types';
import { getSmartSuggestions, AISuggestion } from './services/geminiService';

const App: React.FC = () => {
  const [layers, setLayers] = useState<Layer[]>([]);
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gridMode, setGridMode] = useState(GRID_MODES.NONE);
  const [activeTab, setActiveTab] = useState<'media' | 'text' | 'audio' | 'ai' | 'export'>('media');
  const [aiLoading, setAiLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<AISuggestion | null>(null);
  
  const videoRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<number | null>(null);
  const duration = 60; // Max 60s for TikTok safety

  // Handle Playback
  useEffect(() => {
    if (isPlaying) {
      const start = Date.now() - (currentTime * 1000);
      const step = () => {
        const now = Date.now();
        const nextTime = (now - start) / 1000;
        if (nextTime >= duration) {
          setIsPlaying(false);
          setCurrentTime(0);
        } else {
          setCurrentTime(nextTime);
          playheadRef.current = requestAnimationFrame(step);
        }
      };
      playheadRef.current = requestAnimationFrame(step);
    } else if (playheadRef.current) {
      cancelAnimationFrame(playheadRef.current);
    }
    return () => {
      if (playheadRef.current) cancelAnimationFrame(playheadRef.current);
    };
  }, [isPlaying, duration]);

  const addTextLayer = () => {
    const newText: TextLayer = {
      id: Math.random().toString(36).substr(2, 9),
      type: LayerType.TEXT,
      name: 'Nuevo Texto',
      content: 'Escribe tu frase...',
      startTime: currentTime,
      duration: 5,
      zIndex: layers.length + 1,
      x: 50,
      y: 50,
      scale: 1,
      opacity: 1,
      fontFamily: FONTS[0].value,
      fontSize: 24,
      color: '#ffffff',
      textAlign: 'center',
      fontWeight: '700',
      italic: false,
      letterSpacing: 0,
      lineHeight: 1.2
    };
    setLayers([...layers, newText]);
    setSelectedLayerId(newText.id);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const isAudio = file.type.startsWith('audio/');
    const isVideo = file.type.startsWith('video/');
    
    const newLayer: Layer = {
      id: Math.random().toString(36).substr(2, 9),
      type: isAudio ? LayerType.AUDIO : isVideo ? LayerType.VIDEO : LayerType.IMAGE,
      name: file.name,
      startTime: currentTime,
      duration: 10,
      zIndex: layers.length + 1,
      url,
      ...(isAudio ? { volume: 1, playbackRate: 1, trimStart: 0 } : {
        x: 50, y: 50, scale: 1, opacity: 1, playbackRate: 1, volume: 1, muted: false, trimStart: 0, trimEnd: 10
      })
    } as any;
    
    setLayers([...layers, newLayer]);
  };

  const selectedLayer = layers.find(l => l.id === selectedLayerId);

  const updateSelectedLayer = (updates: Partial<Layer>) => {
    if (!selectedLayerId) return;
    setLayers(layers.map(l => l.id === selectedLayerId ? { ...l, ...updates } : l) as Layer[]);
  };

  const handleMagicAI = async () => {
    setAiLoading(true);
    const res = await getSmartSuggestions("Inspirational quote about resilience and nature");
    setSuggestions(res);
    setAiLoading(false);
  };

  return (
    <div className="flex h-screen bg-black text-zinc-100 overflow-hidden select-none">
      {/* Sidebar - Tools */}
      <div className="w-20 bg-zinc-950 border-r border-zinc-900 flex flex-col items-center py-6 space-y-8">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-bold mb-4 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          DR
        </div>
        
        <button onClick={() => setActiveTab('media')} className={`p-3 rounded-xl transition ${activeTab === 'media' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}>
          <Icons.Plus />
        </button>
        <button onClick={() => setActiveTab('text')} className={`p-3 rounded-xl transition ${activeTab === 'text' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}>
          <Icons.Text />
        </button>
        <button onClick={() => setActiveTab('audio')} className={`p-3 rounded-xl transition ${activeTab === 'audio' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}>
          <Icons.Music />
        </button>
        <button onClick={() => setActiveTab('ai')} className={`p-3 rounded-xl transition ${activeTab === 'ai' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}>
          <Icons.Magic />
        </button>
        
        <div className="mt-auto">
            <button onClick={() => setActiveTab('export')} className="p-3 bg-red-600 rounded-xl text-white hover:bg-red-500 transition shadow-lg shadow-red-600/20">
              <span className="text-[10px] font-bold">OUT</span>
            </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <div className="h-14 border-b border-zinc-900 flex items-center px-6 justify-between bg-zinc-950/80 backdrop-blur-md">
            <h1 className="text-sm font-semibold tracking-widest uppercase">DeRose Studio Pro</h1>
            <div className="flex space-x-4">
                <button 
                  onClick={() => setGridMode(prev => prev === GRID_MODES.NONE ? GRID_MODES.FIBONACCI : (prev === GRID_MODES.FIBONACCI ? GRID_MODES.RULE_OF_THIRDS : GRID_MODES.NONE))}
                  className={`flex items-center space-x-2 text-xs px-3 py-1.5 rounded-lg border transition ${gridMode !== GRID_MODES.NONE ? 'border-white text-white' : 'border-zinc-800 text-zinc-500'}`}
                >
                    <Icons.Grid />
                    <span>Malla: {gridMode.toUpperCase()}</span>
                </button>
                <div className="flex items-center space-x-2 bg-zinc-900 rounded-lg px-3 py-1">
                    <span className="text-[10px] text-zinc-500">PROYECTO:</span>
                    <span className="text-xs font-mono">TIKTOK_916_01</span>
                </div>
            </div>
        </div>

        {/* Workspace: Side Panels + Canvas */}
        <div className="flex-1 flex min-h-0">
            {/* Context Panel */}
            <div className="w-80 border-r border-zinc-900 bg-zinc-950 overflow-y-auto scrollbar-hide p-4">
                {activeTab === 'media' && (
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-zinc-400">MEDIA</h2>
                        <label className="block p-8 border-2 border-dashed border-zinc-800 rounded-xl hover:border-zinc-600 transition cursor-pointer text-center">
                            <input type="file" onChange={handleFileUpload} className="hidden" accept="video/*,image/*,audio/*" />
                            <div className="flex flex-col items-center">
                                <Icons.Plus />
                                <span className="text-xs mt-2">Importar Archivo</span>
                                <span className="text-[10px] text-zinc-500 mt-1">Soporta HD/4K, MP4, MOV, MP3</span>
                            </div>
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {layers.filter(l => l.type !== LayerType.TEXT).map(l => (
                                <div key={l.id} className="aspect-square bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 relative group">
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 bg-black/50 transition">
                                        <button onClick={() => setSelectedLayerId(l.id)}>EDIT</button>
                                    </div>
                                    <div className="p-2 truncate text-[10px]">{l.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'text' && (
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Estilos de Texto</h2>
                        <button 
                            onClick={addTextLayer}
                            className="w-full py-3 bg-zinc-100 text-black rounded-lg font-bold text-sm hover:bg-white transition"
                        >
                            + Añadir Frase
                        </button>
                        
                        {selectedLayer?.type === LayerType.TEXT && (
                            <div className="space-y-4 mt-6 border-t border-zinc-900 pt-6">
                                <div>
                                    <label className="text-[10px] text-zinc-500 uppercase block mb-1">Contenido</label>
                                    <textarea 
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs focus:ring-1 ring-zinc-500 outline-none"
                                        rows={3}
                                        value={(selectedLayer as TextLayer).content}
                                        onChange={(e) => updateSelectedLayer({ content: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] text-zinc-500 uppercase block mb-1">Tipografía</label>
                                    <select 
                                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs"
                                        value={(selectedLayer as TextLayer).fontFamily}
                                        onChange={(e) => updateSelectedLayer({ fontFamily: e.target.value })}
                                    >
                                        {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Tamaño</label>
                                        <input 
                                            type="range" min="10" max="100" 
                                            value={(selectedLayer as TextLayer).fontSize}
                                            onChange={(e) => updateSelectedLayer({ fontSize: parseInt(e.target.value) })}
                                            className="w-full accent-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-zinc-500 uppercase block mb-1">Opacidad</label>
                                        <input 
                                            type="range" min="0" max="1" step="0.1"
                                            value={(selectedLayer as TextLayer).opacity}
                                            onChange={(e) => updateSelectedLayer({ opacity: parseFloat(e.target.value) })}
                                            className="w-full accent-white"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'ai' && (
                    <div className="space-y-4">
                        <h2 className="text-sm font-bold text-zinc-400">Sugerencias Inteligentes</h2>
                        <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
                            <p className="text-[11px] text-zinc-400 mb-4">Usa la IA de DeRose para optimizar tus frases y hashtags virales.</p>
                            <button 
                                onClick={handleMagicAI}
                                disabled={aiLoading}
                                className="w-full py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-xs font-bold disabled:opacity-50"
                            >
                                {aiLoading ? 'Pensando...' : 'Generar Viral Plan'}
                            </button>
                        </div>
                        
                        {suggestions && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                <div>
                                    <h3 className="text-[10px] font-bold text-zinc-500 uppercase mb-2">Captions Recomendadas</h3>
                                    {suggestions.captions.map((c, i) => (
                                        <div key={i} className="p-2 bg-zinc-900 rounded border border-zinc-800 text-[11px] mb-2 cursor-pointer hover:bg-zinc-800" onClick={() => {
                                            if (selectedLayer?.type === LayerType.TEXT) updateSelectedLayer({ content: c });
                                            else addTextLayer();
                                        }}>
                                            "{c}"
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-bold text-zinc-500 uppercase mb-2">Hashtags Estratégicos</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {suggestions.hashtags.map((h, i) => (
                                            <span key={i} className="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-300">
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Canvas Preview Area */}
            <div className="flex-1 flex flex-col items-center justify-center bg-zinc-900/20 relative">
                {/* Visual Preview Container (9:16) */}
                <div 
                    ref={videoRef}
                    className="relative bg-black shadow-2xl overflow-hidden aspect-[9/16] h-[75vh]"
                    style={{ 
                        boxShadow: '0 0 100px rgba(0,0,0,0.8)',
                    }}
                >
                    {/* Render Visual Layers */}
                    {layers
                      .filter(l => l.type !== LayerType.AUDIO)
                      .filter(l => currentTime >= l.startTime && currentTime <= (l.startTime + l.duration))
                      .sort((a, b) => a.zIndex - b.zIndex)
                      .map((layer) => {
                        const style: React.CSSProperties = {
                            position: 'absolute',
                            left: `${(layer as any).x}%`,
                            top: `${(layer as any).y}%`,
                            transform: `translate(-50%, -50%) scale(${(layer as any).scale})`,
                            zIndex: layer.zIndex,
                            opacity: (layer as any).opacity,
                            pointerEvents: 'auto',
                            transition: isPlaying ? 'none' : 'all 0.1s'
                        };

                        if (layer.type === LayerType.TEXT) {
                            const tl = layer as TextLayer;
                            return (
                                <div 
                                    key={layer.id} 
                                    style={{
                                        ...style,
                                        fontFamily: tl.fontFamily,
                                        fontSize: `${tl.fontSize}px`,
                                        color: tl.color,
                                        textAlign: tl.textAlign,
                                        fontWeight: tl.fontWeight,
                                        fontStyle: tl.italic ? 'italic' : 'normal',
                                        letterSpacing: `${tl.letterSpacing}px`,
                                        lineHeight: tl.lineHeight,
                                        width: '80%',
                                        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                                    }}
                                    className={`p-2 border-2 ${selectedLayerId === layer.id ? 'border-white' : 'border-transparent'}`}
                                    onClick={(e) => { e.stopPropagation(); setSelectedLayerId(layer.id); }}
                                >
                                    {tl.content}
                                </div>
                            );
                        }

                        if (layer.type === LayerType.VIDEO || layer.type === LayerType.IMAGE) {
                            const ml = layer as MediaLayer;
                            return (
                                <div 
                                    key={layer.id} 
                                    style={style}
                                    className={`w-full h-full flex items-center justify-center border-2 ${selectedLayerId === layer.id ? 'border-white' : 'border-transparent'}`}
                                    onClick={(e) => { e.stopPropagation(); setSelectedLayerId(layer.id); }}
                                >
                                    {layer.type === LayerType.IMAGE ? (
                                        <img src={ml.url} className="w-full h-full object-cover" />
                                    ) : (
                                        <video src={ml.url} className="w-full h-full object-cover" muted={ml.muted} />
                                    )}
                                </div>
                            );
                        }
                        return null;
                    })}

                    <GridOverlay mode={gridMode} />
                </div>

                {/* Playback Controls */}
                <div className="mt-8 flex items-center space-x-6">
                    <button className="text-zinc-500 hover:text-white transition"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg></button>
                    <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-xl shadow-white/10"
                    >
                        {isPlaying ? <Icons.Pause /> : <Icons.Play />}
                    </button>
                    <button className="text-zinc-500 hover:text-white transition"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18h2V6H6zm3.5-6L18 6v12z"/></svg></button>
                </div>
            </div>

            {/* Right Adjustment Panel (Quick Tweaks) */}
            <div className="w-12 bg-zinc-950 border-l border-zinc-900 flex flex-col items-center py-6 space-y-6">
                <button title="Ajustar" className="text-zinc-500 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg></button>
                <button title="Volumen" className="text-zinc-500 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg></button>
                <button title="Recortar" className="text-zinc-500 hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 21l3-3m-3 3l-3-3m3 3V3m6 18l3-3m-3 3l-3-3m3 3V3"/></svg></button>
            </div>
        </div>

        {/* Timeline Area */}
        <div className="h-64 border-t border-zinc-900">
          <Timeline 
            layers={layers}
            currentTime={currentTime}
            totalDuration={duration}
            onSeek={setCurrentTime}
            onLayerSelect={setSelectedLayerId}
            selectedLayerId={selectedLayerId}
          />
        </div>
      </div>
    </div>
  );
};

export default App;

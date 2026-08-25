import React from 'react';

interface FarmVisualizerProps {
  gallinas: number;
  conejos: number;
  totalAnimales: number;
  totalPatas: number;
}

export const FarmVisualizer: React.FC<FarmVisualizerProps> = ({
  gallinas,
  conejos,
  totalAnimales,
  totalPatas
}) => {
  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 font-sans">
      <div className="flex items-center justify-between mb-3 text-xs font-mono text-cyan-400">
        <span>🚜 Granja Lógica (Sistema 2x2)</span>
        <span className="text-slate-300">
          Total: <strong className="text-white">{totalAnimales}</strong> animales | <strong className="text-amber-400">{totalPatas}</strong> patas
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Gallinas card */}
        <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-lg flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-2xl">
            🐔
          </div>
          <div>
            <div className="text-xs text-amber-300 font-medium">Gallinas (2 patas c/u)</div>
            <div className="text-xl font-bold font-mono text-white">
              {gallinas} <span className="text-xs font-normal text-slate-400">animales</span>
            </div>
            <div className="text-xs font-mono text-amber-400/80">
              = {gallinas * 2} patas
            </div>
          </div>
        </div>

        {/* Conejos card */}
        <div className="p-3 bg-cyan-950/30 border border-cyan-500/40 rounded-lg flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-2xl">
            🐇
          </div>
          <div>
            <div className="text-xs text-cyan-300 font-medium">Conejos (4 patas c/u)</div>
            <div className="text-xl font-bold font-mono text-white">
              {conejos} <span className="text-xs font-normal text-slate-400">animales</span>
            </div>
            <div className="text-xs font-mono text-cyan-400/80">
              = {conejos * 4} patas
            </div>
          </div>
        </div>
      </div>

      {/* Equation display */}
      <div className="mt-3 p-2 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-2">
        <span>Ecuación 1: {gallinas} 🐔 + {conejos} 🐇 = {totalAnimales} animales</span>
        <span>Ecuación 2: ({gallinas}×2) + ({conejos}×4) = {totalPatas} patas</span>
      </div>
    </div>
  );
};

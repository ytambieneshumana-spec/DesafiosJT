import React from 'react';

interface CollatzVisualizerProps {
  sequence: number[];
  steps: number;
  start: number;
  maxVal: number;
}

export const CollatzVisualizer: React.FC<CollatzVisualizerProps> = ({
  sequence,
  steps,
  start,
  maxVal
}) => {
  if (!sequence || sequence.length === 0) return null;

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
        <span className="text-cyan-400 font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          Órbita de Collatz (3n + 1)
        </span>
        <div className="flex items-center gap-3 text-slate-300">
          <span>Inicio: <strong className="text-white">{start}</strong></span>
          <span>Pasos: <strong className="text-amber-400">{steps}</strong></span>
          <span>Pico máximo: <strong className="text-emerald-400">{maxVal}</strong></span>
        </div>
      </div>

      {/* Visual representation of the path as pills/sequence */}
      <div className="flex flex-wrap items-center gap-1.5 max-h-48 overflow-y-auto p-2 bg-slate-950/80 rounded-lg border border-slate-800 text-xs">
        {sequence.map((num, idx) => {
          const isStart = idx === 0;
          const isEnd = idx === sequence.length - 1;
          const isMax = num === maxVal && sequence.length > 1;
          const isEven = num % 2 === 0;

          let badgeStyle = 'bg-slate-800 text-slate-200 border-slate-700';
          if (isStart) badgeStyle = 'bg-blue-600 text-white font-bold border-blue-400';
          else if (isEnd) badgeStyle = 'bg-emerald-600 text-white font-bold border-emerald-400';
          else if (isMax) badgeStyle = 'bg-amber-500 text-slate-950 font-bold border-amber-300';
          else if (isEven) badgeStyle = 'bg-slate-800/90 text-cyan-300 border-cyan-900/50';
          else badgeStyle = 'bg-indigo-950/90 text-indigo-300 border-indigo-800/50';

          return (
            <React.Fragment key={idx}>
              <span
                className={`px-2 py-0.5 rounded border text-[11px] transition-all hover:scale-105 ${badgeStyle}`}
                title={`Paso ${idx}: ${num} (${isEven ? 'Par: n/2' : 'Impar: 3n+1'})`}
              >
                {num}
              </span>
              {!isEnd && <span className="text-slate-600 text-[10px]">→</span>}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-cyan-400"></span> Par (÷2)</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-indigo-400"></span> Impar (×3+1)</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-amber-400"></span> Pico máximo</span>
        </div>
        <span className="text-slate-500">Regla: Par → n/2 | Impar → 3n+1</span>
      </div>
    </div>
  );
};

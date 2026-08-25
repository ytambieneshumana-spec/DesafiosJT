import React from 'react';
import { Lock, Check, X } from 'lucide-react';

interface PasswordCrackerVisualizerProps {
  soluciones: { c1: number; c2: number; c3: number; pass: string; explicacion: string }[];
}

export const PasswordCrackerVisualizer: React.FC<PasswordCrackerVisualizerProps> = ({ soluciones }) => {
  const tests = [
    { c1: 0, c2: 0, c3: 0, valid: true, note: '0 es par, 2×0=0, 0+0=0 (Válido si se acepta 0)' },
    { c1: 1, c2: 2, c3: 3, valid: false, note: 'Descarta: 1 no es número par' },
    { c1: 2, c2: 4, c3: 6, valid: true, note: '¡Válido! 2 es par, 2×2=4, 2+4=6 (todas ≤ 9)' },
    { c1: 3, c2: 6, c3: 9, valid: false, note: 'Descarta: 3 no es número par' },
    { c1: 4, c2: 8, c3: 12, valid: false, note: 'Descarta: C3 = 4+8 = 12 (supera el 9)' },
    { c1: 6, c2: 12, c3: 18, valid: false, note: 'Descarta: C2 y C3 superan el 9' }
  ];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 font-sans">
      <div className="flex items-center justify-between mb-3 text-xs font-mono text-cyan-400">
        <span className="flex items-center gap-1.5 font-bold">
          <Lock className="w-4 h-4 text-amber-400" />
          Análisis del Candado Criptográfico
        </span>
        <span className="text-emerald-400">
          Solución: <strong className="text-white bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40">246</strong>
        </span>
      </div>

      {/* Visual combination dials */}
      <div className="flex items-center justify-center gap-3 py-3 bg-slate-950 rounded-lg border border-slate-800 mb-3">
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono mb-1">C1 (Par)</span>
          <div className="w-12 h-14 bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-cyan-500 rounded-lg flex items-center justify-center text-2xl font-bold font-mono text-cyan-300 shadow-md">
            2
          </div>
        </div>
        <span className="text-slate-500 font-bold text-lg">·</span>
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono mb-1">C2 (Doble)</span>
          <div className="w-12 h-14 bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-cyan-500 rounded-lg flex items-center justify-center text-2xl font-bold font-mono text-cyan-300 shadow-md">
            4
          </div>
        </div>
        <span className="text-slate-500 font-bold text-lg">·</span>
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 font-mono mb-1">C3 (Suma)</span>
          <div className="w-12 h-14 bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-cyan-500 rounded-lg flex items-center justify-center text-2xl font-bold font-mono text-cyan-300 shadow-md">
            6
          </div>
        </div>
      </div>

      {/* Breakdown table */}
      <div className="space-y-1.5 text-xs font-mono">
        <div className="text-[11px] text-slate-400 mb-1">Evaluación de posibles primeros dígitos pares:</div>
        {tests.map((t, idx) => (
          <div
            key={idx}
            className={`p-2 rounded flex items-center justify-between border ${
              t.valid
                ? 'bg-emerald-950/40 border-emerald-600/40 text-emerald-300'
                : 'bg-slate-950/50 border-slate-800 text-slate-400 opacity-60'
            }`}
          >
            <div className="flex items-center gap-2">
              {t.valid ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-slate-500" />}
              <span className="font-bold text-white">[{t.c1}][{t.c2}][{t.c3}]</span>
            </div>
            <span className="text-[11px]">{t.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

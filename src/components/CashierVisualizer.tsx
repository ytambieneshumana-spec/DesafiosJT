import React from 'react';
import { Banknote } from 'lucide-react';

interface CashierVisualizerProps {
  b10000: number;
  b2000: number;
  b1000: number;
  b500: number;
  b100: number;
  monto: number;
  totalBilletes: number;
}

export const CashierVisualizer: React.FC<CashierVisualizerProps> = ({
  b10000,
  b2000,
  b1000,
  b500,
  b100,
  monto,
  totalBilletes
}) => {
  const denominations = [
    { value: 10000, count: b10000, bg: 'bg-emerald-900/40 border-emerald-500/50 text-emerald-300', tag: '$10.000 (San Martín)' },
    { value: 2000, count: b2000, bg: 'bg-purple-900/40 border-purple-500/50 text-purple-300', tag: '$2.000 (Carrillo/Grierson)' },
    { value: 1000, count: b1000, bg: 'bg-amber-900/40 border-amber-500/50 text-amber-300', tag: '$1.000 (Hornero / San Martín)' },
    { value: 500, count: b500, bg: 'bg-teal-900/40 border-teal-500/50 text-teal-300', tag: '$500 (Yaguareté)' },
    { value: 100, count: b100, bg: 'bg-violet-900/40 border-violet-500/50 text-violet-300', tag: '$100 (Taruca / Roca)' }
  ];

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 font-sans">
      <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
        <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
          <Banknote className="w-4 h-4" />
          Desglose Óptimo de Billetes (Algoritmo Voraz)
        </span>
        <span className="text-xs font-semibold text-slate-300">
          Total: <span className="text-emerald-400 font-mono">${monto.toLocaleString('es-AR')}</span> ({totalBilletes} billetes)
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {denominations.map((d) => (
          <div
            key={d.value}
            className={`p-2.5 rounded-lg border flex flex-col justify-between transition-all ${
              d.count > 0 ? d.bg : 'bg-slate-950/40 border-slate-800/60 opacity-40'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold">${d.value.toLocaleString('es-AR')}</span>
              {d.count > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-slate-900 text-[10px] font-bold">
                  ×{d.count}
                </span>
              )}
            </div>
            <div className="mt-2 text-center py-1">
              <span className="text-lg font-extrabold font-mono">
                {d.count}
              </span>
              <span className="block text-[10px] opacity-75">
                {d.count === 1 ? 'billete' : 'billetes'}
              </span>
            </div>
            <div className="text-[10px] font-mono text-right opacity-70 border-t border-current/10 pt-1">
              = ${(d.value * d.count).toLocaleString('es-AR')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

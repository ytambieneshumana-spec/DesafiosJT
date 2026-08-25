import React from 'react';

interface TriangleVisualizerProps {
  a: number;
  b: number;
  c: number;
  tipo?: string;
  esValido: boolean;
}

export const TriangleVisualizer: React.FC<TriangleVisualizerProps> = ({ a, b, c, tipo, esValido }) => {
  if (!esValido) {
    return (
      <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-center text-rose-800 text-sm">
        <span className="font-semibold block mb-1">⚠️ Lados no geométricos</span>
        Con las medidas {a}, {b} y {c} los segmentos no logran cerrarse para formar un triángulo.
      </div>
    );
  }

  // Calculate SVG triangle coordinates using law of cosines
  // Place side A along horizontal base
  const scale = 140 / Math.max(a, b, c, 1);
  const sideA = a * scale;
  const sideB = b * scale;
  const sideC = c * scale;

  // cos(C_angle) between A and B to find third vertex
  // c^2 = a^2 + b^2 - 2ab*cos(gamma) => cos(gamma) = (a^2 + b^2 - c^2) / (2ab)
  const cosGamma = Math.max(-1, Math.min(1, (a * a + b * b - c * c) / (2 * a * b)));
  const sinGamma = Math.sqrt(Math.max(0, 1 - cosGamma * cosGamma));

  const p1 = { x: 30, y: 150 }; // Left vertex
  const p2 = { x: 30 + sideA, y: 150 }; // Right vertex
  const p3 = { x: 30 + sideB * cosGamma, y: 150 - sideB * sinGamma }; // Top vertex

  const width = Math.max(p2.x + 40, p3.x + 40, 220);
  const height = 180;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-slate-900 text-slate-100 rounded-xl shadow-inner border border-slate-800">
      <div className="text-xs font-mono text-cyan-400 mb-2 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
        Visualización Geométrica: Lado A={a} | B={b} | C={c} {tipo ? `(${tipo})` : ''}
      </div>
      <svg width={width} height={height} className="overflow-visible">
        {/* Fill triangle */}
        <polygon
          points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
          className="fill-cyan-500/20 stroke-cyan-400 stroke-2 transition-all duration-500"
        />
        {/* Vertices */}
        <circle cx={p1.x} cy={p1.y} r={4} className="fill-amber-400" />
        <circle cx={p2.x} cy={p2.y} r={4} className="fill-amber-400" />
        <circle cx={p3.x} cy={p3.y} r={4} className="fill-amber-400" />

        {/* Labels */}
        <text x={(p1.x + p2.x) / 2} y={p1.y + 18} fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">
          Lado A: {a}
        </text>
        <text x={(p1.x + p3.x) / 2 - 12} y={(p1.y + p3.y) / 2} fill="#94a3b8" fontSize="11" textAnchor="end" fontFamily="monospace">
          B: {b}
        </text>
        <text x={(p2.x + p3.x) / 2 + 12} y={(p2.y + p3.y) / 2} fill="#94a3b8" fontSize="11" textAnchor="start" fontFamily="monospace">
          C: {c}
        </text>
      </svg>
      {tipo && (
        <div className="mt-2 text-xs font-semibold px-3 py-1 bg-cyan-950 text-cyan-300 border border-cyan-800/80 rounded-full">
          {tipo === 'EQUILÁTERO' && '✨ 3 Lados Iguales'}
          {tipo === 'ISÓSCELES' && '⚖️ 2 Lados Iguales'}
          {tipo === 'ESCALENO' && '📐 3 Lados Desiguales'}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { LevelId, LevelInfo } from '../types';
import { LEVELS_DATA } from '../data/challengesData';
import {
  Map,
  Star,
  ChevronRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Award
} from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';

interface WorldQuestMapProps {
  selectedLevel: LevelId;
  onSelectLevel: (levelId: LevelId) => void;
  completedIds: string[];
  totalChallengesByLevel: Record<LevelId, number>;
}

export const WorldQuestMap: React.FC<WorldQuestMapProps> = ({
  selectedLevel,
  onSelectLevel,
  completedIds,
  totalChallengesByLevel
}) => {
  const levels: LevelId[] = [1, 2, 3, 4];

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#002B49] bg-slate-950 text-white mb-8">
      {/* Background artwork */}
      <div className="absolute inset-0 z-0 opacity-25 mix-blend-screen">
        <img
          src="/src/assets/images/quest_map_hero_1787672040570.jpg"
          alt="Mapa de Mundos EIS"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Cyber gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-[#001829]/90" />

      {/* Content */}
      <div className="relative z-10 p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500 text-slate-950 font-bold shadow-lg">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
                  Explorador de Reinos
                </span>
                <span className="text-xs text-sky-300 font-mono">4 Zonas Algorítmicas</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                Mapa de Misiones EIS C++
              </h3>
            </div>
          </div>

          <p className="text-xs text-slate-300 max-w-sm">
            Selecciona un reino para desbloquear sus desafíos y probar tus soluciones en el laboratorio en vivo.
          </p>
        </div>

        {/* 4 World Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {levels.map((levelId) => {
            const info = LEVELS_DATA[levelId];
            const isSelected = selectedLevel === levelId;
            const totalInLevel = totalChallengesByLevel[levelId] || 0;

            // Calculate completed in this level
            // We can approximate or filter by challenge IDs for each level
            const completedInThisLevel = completedIds.filter((id) => {
              // Level 1: num-escondido, reparto-justo, conversor-tiempo, num-invertido
              if (levelId === 1) return ['num-escondido', 'reparto-justo', 'conversor-tiempo', 'num-invertido'].includes(id);
              if (levelId === 2) return ['par-impar-especial', 'numero-medio', 'triangulo-posible', 'clasificador-triangulos', 'anio-bisiesto', 'ascensor-inteligente'].includes(id);
              if (levelId === 3) return ['suma-cifras', 'numero-capicua', 'contador-divisores', 'es-primo', 'adivinar-pistas'].includes(id);
              if (levelId === 4) return ['contrasena-numerica', 'patas-granja', 'numeros-amigos', 'camino-hasta-uno', 'cajero-logico'].includes(id);
              return false;
            }).length;

            const isAllCompleted = completedInThisLevel === totalInLevel && totalInLevel > 0;

            let iconEmoji = '🧮';
            if (levelId === 2) iconEmoji = '⚡';
            if (levelId === 3) iconEmoji = '🔄';
            if (levelId === 4) iconEmoji = '🧩';

            return (
              <button
                key={levelId}
                onClick={() => {
                  soundEffects.playClick();
                  onSelectLevel(levelId);
                }}
                className={`p-4 rounded-2xl border-2 text-left transition-all relative overflow-hidden flex flex-col justify-between group cursor-pointer ${
                  isSelected
                    ? 'border-amber-400 bg-sky-950/90 ring-2 ring-amber-400/40 shadow-xl scale-[1.02]'
                    : 'border-slate-800 bg-slate-900/80 hover:border-sky-600 hover:bg-slate-900'
                }`}
              >
                {/* Active glow corner */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/20 blur-xl rounded-full" />
                )}

                <div className="space-y-2.5 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{iconEmoji}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 font-extrabold'
                        : 'bg-slate-800 text-slate-300'
                    }`}>
                      Mundo {levelId}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-white text-sm group-hover:text-amber-300 transition-colors">
                      {info.worldName || info.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                      {info.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom stats and stars */}
                <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs relative z-10">
                  <div className="flex items-center gap-1 font-mono text-[11px]">
                    <span className={completedInThisLevel > 0 ? 'text-amber-400 font-bold' : 'text-slate-500'}>
                      {completedInThisLevel}/{totalInLevel}
                    </span>
                    <span className="text-slate-500">listos</span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400">
                    {isAllCompleted ? (
                      <span className="text-[10px] font-bold bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-600">
                        ¡Dominado!
                      </span>
                    ) : (
                      <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 text-amber-400' : 'text-slate-600'}`} />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { LevelId, LevelInfo } from '../types';
import { LEVELS_DATA } from '../data/challengesData';
import { Calculator, GitBranch, Repeat, Sparkles, CheckCircle2 } from 'lucide-react';

interface LevelSelectorProps {
  selectedLevel: LevelId | 'all';
  setSelectedLevel: (level: LevelId | 'all') => void;
  completedIds: string[];
  challengesCountByLevel: Record<LevelId, { total: number; completed: number }>;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  selectedLevel,
  setSelectedLevel,
  challengesCountByLevel
}) => {
  const getLevelIcon = (id: LevelId) => {
    switch (id) {
      case 1: return <Calculator className="w-5 h-5" />;
      case 2: return <GitBranch className="w-5 h-5" />;
      case 3: return <Repeat className="w-5 h-5" />;
      case 4: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="mb-8">
      {/* Header with All button */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#002B49] tracking-tight">
            Desafíos de Programación en C++
          </h2>
          <p className="text-sm text-slate-600">
            Selecciona un nivel temático para explorar los problemas paso a paso o visualízalos todos.
          </p>
        </div>

        <button
          onClick={() => setSelectedLevel('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border shadow-sm ${
            selectedLevel === 'all'
              ? 'bg-[#002B49] text-white border-[#002B49] ring-2 ring-amber-400/40'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          Ver Todos los Niveles (20)
        </button>
      </div>

      {/* Grid of Level Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {([1, 2, 3, 4] as LevelId[]).map((levelId) => {
          const info: LevelInfo = LEVELS_DATA[levelId];
          const stats = challengesCountByLevel[levelId] || { total: 0, completed: 0 };
          const isSelected = selectedLevel === levelId;
          const isAllCompleted = stats.total > 0 && stats.completed === stats.total;

          return (
            <div
              key={levelId}
              onClick={() => setSelectedLevel(levelId)}
              className={`relative text-left p-4 rounded-2xl border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                isSelected
                  ? 'border-[#002B49] bg-white ring-4 ring-[#002B49]/10 translate-y-[-2px]'
                  : 'border-slate-200/90 bg-white/90 hover:border-slate-300'
              }`}
            >
              {/* Badge & Level tag */}
              <div className="flex items-center justify-between mb-2.5">
                <div className={`p-2 rounded-xl text-white ${
                  levelId === 1 ? 'bg-sky-600' :
                  levelId === 2 ? 'bg-blue-700' :
                  levelId === 3 ? 'bg-indigo-700' : 'bg-amber-600'
                }`}>
                  {getLevelIcon(levelId)}
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${info.color.badgeBg}`}>
                    {info.badge}
                  </span>
                  {isAllCompleted && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-bold text-slate-900 text-sm mb-1 leading-snug">
                {info.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                {info.subtitle}
              </p>

              {/* Topics Pills */}
              <div className="flex flex-wrap gap-1 mb-3">
                {info.topics.slice(0, 3).map((topic, i) => (
                  <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                    {topic}
                  </span>
                ))}
              </div>

              {/* Progress bar */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Progreso:</span>
                <span className="font-mono font-bold text-slate-700">
                  {stats.completed} / {stats.total} resueltos
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isAllCompleted ? 'bg-emerald-500' : 'bg-[#002B49]'
                  }`}
                  style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

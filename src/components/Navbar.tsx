import React from 'react';
import {
  Code2,
  Terminal,
  BookOpen,
  GraduationCap,
  Award,
  Search,
  MonitorPlay,
  CheckCircle,
  ExternalLink,
  Zap,
  Volume2,
  VolumeX,
  User,
  Sparkles
} from 'lucide-react';
import { PlayerAvatar, PlayerStats } from '../types';
import { getRankTitle } from '../data/gameData';
import { soundEffects } from '../utils/soundEffects';

interface NavbarProps {
  activeTab: 'challenges' | 'quiz' | 'terminal' | 'cheatsheet' | 'specialty' | 'certificate';
  setActiveTab: (tab: 'challenges' | 'quiz' | 'terminal' | 'cheatsheet' | 'specialty' | 'certificate') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  completedCount: number;
  totalChallenges: number;
  isPresentationMode: boolean;
  setIsPresentationMode: React.Dispatch<React.SetStateAction<boolean>>;
  currentAvatar: PlayerAvatar;
  playerStats: PlayerStats;
  playerName: string;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  completedCount,
  totalChallenges,
  isPresentationMode,
  setIsPresentationMode,
  currentAvatar,
  playerStats,
  playerName,
  soundEnabled,
  setSoundEnabled,
  onOpenProfile
}) => {
  const rank = getRankTitle(playerStats.xp);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEffects.enabled = next;
    if (next) {
      soundEffects.playCoin();
    }
  };

  const handleTabChange = (tab: 'challenges' | 'quiz' | 'terminal' | 'cheatsheet' | 'specialty' | 'certificate') => {
    soundEffects.playClick();
    setActiveTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#002B49] text-white border-b-4 border-[#D97706] shadow-xl">
      {/* Top institution bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between border-b border-slate-700/60 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-wider text-amber-400 uppercase">UNL</span>
          <span className="text-slate-400">|</span>
          <span className="font-semibold text-slate-200">Universidad Nacional del Litoral</span>
          <span className="text-slate-400 hidden sm:inline">·</span>
          <span className="text-slate-300 hidden sm:inline font-medium">Facultad de Ingeniería Química (FIQ)</span>
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <span className="bg-sky-900/80 text-sky-200 px-2 py-0.5 rounded text-[11px] font-mono border border-sky-700">
            Jornadas de Promoción
          </span>
          <a
            href="https://www.eis.unl.edu.ar/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-amber-300 transition-colors text-[11px]"
          >
            <span>eis.unl.edu.ar</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Header Branding & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Logo & Titles */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('challenges')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-lg border border-amber-300/40 flex-shrink-0 text-xl">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white uppercase font-sans">
                  Escuela Industrial Superior
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-amber-500 text-slate-950 rounded tracking-wider">
                  EIS
                </span>
              </div>
              <p className="text-xs text-sky-200 font-medium">
                Especialidad Técnico en Programación · <span className="text-amber-300 font-semibold">C++ Gaming Quest</span>
              </p>
            </div>
          </div>

          {/* Quick Player Profile & Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Player Avatar Pill */}
            <button
              onClick={() => {
                soundEffects.playClick();
                onOpenProfile();
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-slate-900 border border-sky-600/60 text-xs text-white transition-all shadow-md cursor-pointer group"
              title="Ver Perfil y Logros"
            >
              <span className={`w-6 h-6 rounded-lg bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-sm shadow-xs`}>
                {currentAvatar.emoji}
              </span>
              <div className="text-left">
                <span className="font-extrabold text-amber-300 block text-[11px] leading-tight group-hover:text-amber-200">
                  {playerName || currentAvatar.name}
                </span>
                <span className="font-mono text-[10px] text-sky-300 block leading-tight">
                  {playerStats.xp} XP · {rank.badge}
                </span>
              </div>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className={`p-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                soundEnabled
                  ? 'bg-slate-900 border-slate-700 text-amber-300 hover:bg-slate-800'
                  : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-400'
              }`}
              title={soundEnabled ? 'Silenciar Efectos 8-bit' : 'Activar Efectos 8-bit'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Presentation Mode Toggle */}
            <button
              onClick={() => setIsPresentationMode(prev => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                isPresentationMode
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md ring-2 ring-amber-400/50'
                  : 'bg-slate-900 text-slate-200 border-slate-700 hover:bg-slate-800'
              }`}
              title="Modo Proyector para pantalla gigante en aula/laboratorio"
            >
              <MonitorPlay className="w-4 h-4" />
              <span className="hidden sm:inline">Proyector</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation & Search Bar */}
        <div className="mt-3 pt-2 border-t border-slate-700/60 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <nav className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs sm:text-sm font-medium">
            <button
              onClick={() => handleTabChange('challenges')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'challenges'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Desafíos C++ ({totalChallenges})</span>
            </button>

            <button
              onClick={() => handleTabChange('quiz')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-cyan-300 hover:bg-white/10 hover:text-cyan-200'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Trivia Relámpago ⚡</span>
            </button>

            <button
              onClick={() => handleTabChange('terminal')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'terminal'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>Terminal GCC</span>
            </button>

            <button
              onClick={() => handleTabChange('cheatsheet')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'cheatsheet'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Guía C++</span>
            </button>

            <button
              onClick={() => handleTabChange('specialty')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'specialty'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Especialidad EIS</span>
            </button>

            <button
              onClick={() => handleTabChange('certificate')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'certificate'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                  : 'text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Gamer Pass & Diploma</span>
            </button>
          </nav>

          {/* Search box when on challenges */}
          {activeTab === 'challenges' && (
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar desafío (ej. par, triángulo, primo)..."
                className="w-full bg-slate-900 text-white placeholder-slate-400 text-xs rounded-xl pl-9 pr-3 py-1.5 border border-slate-700 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};


import React from 'react';
import { PlayerAvatar, PlayerStats } from '../types';
import { getRankTitle } from '../data/gameData';
import {
  Gamepad2,
  Zap,
  Trophy,
  Sparkles,
  Volume2,
  VolumeX,
  Compass,
  CheckCircle2,
  Flame,
  Play
} from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';

interface HeroArcadeBannerProps {
  currentAvatar: PlayerAvatar;
  playerStats: PlayerStats;
  completedCount: number;
  totalChallenges: number;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onOpenProfile: () => void;
  onStartChallenges: () => void;
  onStartQuiz: () => void;
}

export const HeroArcadeBanner: React.FC<HeroArcadeBannerProps> = ({
  currentAvatar,
  playerStats,
  completedCount,
  totalChallenges,
  soundEnabled,
  setSoundEnabled,
  onOpenProfile,
  onStartChallenges,
  onStartQuiz
}) => {
  const rank = getRankTitle(playerStats.xp);
  const progressPercent = Math.round((completedCount / totalChallenges) * 100);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEffects.enabled = next;
    if (next) {
      soundEffects.playCoin();
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#002B49] bg-[#001829] text-white mb-8">
      {/* Background Graphic Image Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity">
        <img
          src="/src/assets/images/arcade_hero_banner_1787672026099.jpg"
          alt="Arcade Hero Banner EIS"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Cyber gradient tint overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#001829]/95 via-[#002B49]/80 to-[#001829]/90" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />

      {/* Top Floating Controls */}
      <div className="relative z-10 p-5 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left: Branding & Taglines */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jornadas EIS · UNL</span>
            </span>

            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-900/80 text-sky-200 border border-sky-600/50 font-mono text-xs font-semibold">
              <Gamepad2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Gaming Quest C++</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white font-sans drop-shadow-md">
            Desafía tu Mente con <span className="text-amber-400 underline decoration-cyan-400">C++</span>
          </h1>

          <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed font-sans max-w-xl">
            ¡Bienvenido/a al stand interactivo de la <strong>Escuela Industrial Superior</strong>! Supera 20 misiones algorítmicas, desbloquea logros, desafía el reloj en la trivia relámpago y gana tu diploma de programador/a.
          </p>

          {/* Quick Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                soundEffects.playClick();
                onStartChallenges();
              }}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:shadow-amber-500/30 transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Elegir Desafío & Jugar</span>
            </button>

            <button
              onClick={() => {
                soundEffects.playClick();
                onStartQuiz();
              }}
              className="px-4 py-3 rounded-2xl bg-sky-950/90 hover:bg-sky-900 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Desafío Relámpago (Trivia)</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                soundEnabled
                  ? 'bg-slate-800/80 border-slate-600 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-900/80 border-slate-800 text-slate-500 hover:text-slate-400'
              }`}
              title={soundEnabled ? 'Sonidos 8-bit Activados' : 'Sonidos Desactivados'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Right: Player Gamer Card Widget */}
        <div className="w-full lg:w-80 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-sky-700/40 p-4 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-[11px] font-mono font-bold text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              Ficha del Jugador
            </span>
            <button
              onClick={() => {
                soundEffects.playClick();
                onOpenProfile();
              }}
              className="text-[11px] font-bold text-amber-400 hover:text-amber-300 underline"
            >
              Cambiar Avatar
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div
              onClick={onOpenProfile}
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-3xl shadow-lg border-2 border-white/30 cursor-pointer hover:scale-105 transition-transform flex-shrink-0`}
            >
              {currentAvatar.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-white text-sm truncate">
                  {currentAvatar.name}
                </h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${rank.color}`}>
                  {rank.badge}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {rank.title}
              </p>
              <div className="flex items-center gap-2 mt-0.5 text-xs font-mono font-bold text-amber-400">
                <span>{playerStats.xp} XP</span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-0.5 text-orange-400">
                  <Flame className="w-3 h-3 fill-orange-400" />
                  Racha {playerStats.streak}x
                </span>
              </div>
            </div>
          </div>

          {/* Progress Mini Bar */}
          <div className="space-y-1 pt-1 border-t border-slate-900">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Misiones C++:</span>
              <span className="font-mono font-bold text-cyan-300">
                {completedCount} / {totalChallenges} ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

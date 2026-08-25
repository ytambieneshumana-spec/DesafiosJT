import React, { useState } from 'react';
import { PlayerAvatar, PlayerStats } from '../types';
import { AVATARS, ACHIEVEMENTS, getRankTitle } from '../data/gameData';
import {
  Trophy,
  X,
  Sparkles,
  Award,
  Check,
  Flame,
  Shield,
  UserCheck,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';
import confetti from 'canvas-confetti';

interface PlayerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAvatar: PlayerAvatar;
  onSelectAvatar: (avatar: PlayerAvatar) => void;
  playerStats: PlayerStats;
  playerName: string;
  setPlayerName: (name: string) => void;
  completedIds: string[];
}

export const PlayerProfileModal: React.FC<PlayerProfileModalProps> = ({
  isOpen,
  onClose,
  currentAvatar,
  onSelectAvatar,
  playerStats,
  playerName,
  setPlayerName,
  completedIds
}) => {
  if (!isOpen) return null;

  const rank = getRankTitle(playerStats.xp);
  const unlockedAchievements = ACHIEVEMENTS.filter((ach) => ach.isUnlocked(completedIds, playerStats));

  const handlePickAvatar = (avatar: PlayerAvatar) => {
    soundEffects.playClick();
    onSelectAvatar(avatar);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl border-4 border-[#002B49] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="bg-[#002B49] text-white p-5 flex items-center justify-between border-b-2 border-amber-500">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500 text-slate-950 rounded-xl font-bold">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg tracking-tight uppercase">
                Perfil de Jugador & Logros
              </h3>
              <p className="text-xs text-sky-200">
                Personaliza tu ficha y revisa tus medallas en el taller de la EIS
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 flex-1 text-slate-900">
          {/* Player Identity Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#001829] to-[#002B49] text-white border border-sky-800 flex flex-col sm:flex-row items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-4xl shadow-xl border-2 border-amber-400`}>
              {currentAvatar.emoji}
            </div>

            <div className="flex-1 text-center sm:text-left space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Tu Alias Gamer..."
                  className="bg-slate-900/90 text-amber-300 font-extrabold text-base px-2.5 py-1 rounded-lg border border-slate-700 focus:outline-none focus:border-amber-400 font-mono"
                />
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${rank.color}`}>
                  {rank.badge} · {rank.title}
                </span>
              </div>
              <p className="text-xs text-sky-200">
                Especialidad: <strong>{currentAvatar.role}</strong> ({currentAvatar.bonusTitle})
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-xs font-mono pt-1 text-amber-400">
                <span>⚡ {playerStats.xp} Total XP</span>
                <span className="text-slate-500">•</span>
                <span>🎯 {completedIds.length} Misiones</span>
                <span className="text-slate-500">•</span>
                <span>🏆 {unlockedAchievements.length}/{ACHIEVEMENTS.length} Medallas</span>
              </div>
            </div>
          </div>

          {/* Avatar Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                1. Elige tu Avatar de Programación:
              </h4>
              <span className="text-xs text-slate-500">6 Disponibles</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {AVATARS.map((avatar) => {
                const isSelected = currentAvatar.id === avatar.id;
                return (
                  <button
                    key={avatar.id}
                    onClick={() => handlePickAvatar(avatar)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#002B49] bg-sky-50/60 ring-2 ring-[#002B49]/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatar.bgGradient} flex items-center justify-center text-xl shadow-xs text-white`}>
                      {avatar.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-slate-900 truncate flex items-center justify-between">
                        <span>{avatar.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#002B49]" />}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{avatar.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unlocked Achievements Gallery */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                2. Medallas y Logros ({unlockedAchievements.length} de {ACHIEVEMENTS.length} Desbloqueados):
              </h4>
              <span className="text-xs text-amber-600 font-bold font-mono">
                +{unlockedAchievements.reduce((acc, a) => acc + a.xpBonus, 0)} XP
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ACHIEVEMENTS.map((ach) => {
                const unlocked = ach.isUnlocked(completedIds, playerStats);
                return (
                  <div
                    key={ach.id}
                    className={`p-3 rounded-xl border flex items-start gap-3 transition-all ${
                      unlocked
                        ? 'bg-amber-50/60 border-amber-300 text-amber-950 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 opacity-60 text-slate-500'
                    }`}
                  >
                    <div className="text-2xl flex-shrink-0">
                      {unlocked ? ach.icon : '🔒'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h5 className={`font-bold text-xs ${unlocked ? 'text-slate-900' : 'text-slate-600'}`}>
                          {ach.title}
                        </h5>
                        <span className="text-[10px] font-mono font-bold text-amber-700">
                          +{ach.xpBonus} XP
                        </span>
                      </div>
                      <p className="text-[11px] leading-tight mt-0.5">
                        {ach.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#002B49] text-white font-bold rounded-xl text-xs hover:bg-[#003d66] transition-colors cursor-pointer"
          >
            Guardar y Volver a Jugar
          </button>
        </div>
      </div>
    </div>
  );
};

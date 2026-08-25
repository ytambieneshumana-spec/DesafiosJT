import React, { useState } from 'react';
import { Award, Printer, Sparkles, CheckCircle2, User, Calendar, ShieldCheck, Trophy, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PlayerAvatar, PlayerStats } from '../types';
import { ACHIEVEMENTS, getRankTitle } from '../data/gameData';
import { soundEffects } from '../utils/soundEffects';

interface WorkshopCertificateProps {
  completedCount: number;
  totalChallenges: number;
  completedIds: string[];
  currentAvatar: PlayerAvatar;
  playerStats: PlayerStats;
  playerName: string;
  setPlayerName: (name: string) => void;
}

export const WorkshopCertificate: React.FC<WorkshopCertificateProps> = ({
  completedCount,
  totalChallenges,
  completedIds,
  currentAvatar,
  playerStats,
  playerName,
  setPlayerName
}) => {
  const [currentDate] = useState<string>(() => {
    const d = new Date();
    return d.toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  });

  const rank = getRankTitle(playerStats.xp);
  const unlockedBadges = ACHIEVEMENTS.filter((ach) => ach.isUnlocked(completedIds, playerStats));

  const handlePrint = () => {
    soundEffects.playLevelUp();
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 }
    });
    window.print();
  };

  const progressPercentage = Math.round((completedCount / totalChallenges) * 100);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-md space-y-1">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Personalizar Nombre y Alias del Participante:
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Escribe tu nombre y apellido..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002B49]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-[#002B49] hover:bg-[#003d66] text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>Imprimir / Guardar Diploma Gamer</span>
          </button>
        </div>
      </div>

      {/* Printable Certificate Frame */}
      <div
        id="certificate-print-area"
        className="relative bg-gradient-to-b from-white via-amber-50/20 to-white p-8 sm:p-12 rounded-3xl border-8 border-[#002B49] shadow-2xl overflow-hidden text-center text-slate-900"
      >
        {/* Subtle decorative corners */}
        <div className="absolute top-3 left-3 w-16 h-16 border-t-4 border-l-4 border-[#D97706]" />
        <div className="absolute top-3 right-3 w-16 h-16 border-t-4 border-r-4 border-[#D97706]" />
        <div className="absolute bottom-3 left-3 w-16 h-16 border-b-4 border-l-4 border-[#D97706]" />
        <div className="absolute bottom-3 right-3 w-16 h-16 border-b-4 border-r-4 border-[#D97706]" />

        {/* Header Branding */}
        <div className="mb-6 space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-[#002B49]">
            Universidad Nacional del Litoral · Facultad de Ingeniería Química
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002B49] uppercase tracking-tight">
            Escuela Industrial Superior (EIS)
          </h2>
          <div className="text-xs sm:text-sm font-semibold text-amber-700 uppercase tracking-widest pt-1">
            Especialidad Técnico en Programación · Jornadas de Promoción
          </div>
        </div>

        {/* Certificate Title */}
        <div className="my-6">
          <div className="inline-flex items-center justify-center p-3 bg-amber-500/10 rounded-full mb-2">
            <Award className="w-10 h-10 text-[#D97706]" />
          </div>
          <h3 className="text-xl sm:text-2xl font-serif italic text-slate-800">
            Gamer Pass & Certificado de Mérito Algorítmico C++
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Otorgado al visitante de las Jornadas de Difusión Vocacional
          </p>
        </div>

        {/* Student Avatar & Name */}
        <div className="my-6 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentAvatar.bgGradient} flex items-center justify-center text-3xl shadow-md border-2 border-amber-400`}>
              {currentAvatar.emoji}
            </div>
            <div className="text-left">
              <div className="text-2xl sm:text-3xl font-bold font-serif text-[#002B49] underline decoration-amber-400 decoration-2">
                {playerName || 'Futuro/a Técnico/a Programador/a'}
              </div>
              <div className="text-xs text-slate-600 font-mono">
                Avatar: <strong>{currentAvatar.name}</strong> ({currentAvatar.role})
              </div>
            </div>
          </div>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-700 leading-relaxed pt-2">
            Por haber participado con éxito en el <strong>Taller Interactivo de C++ y Pensamiento Computacional</strong>, demostrando entusiasmo y habilidades lógicas en la resolución de algoritmos, variables, condicionales, bucles y estructuras matemáticas.
          </p>
        </div>

        {/* Gamer Stats Badges */}
        <div className="my-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="text-[10px] text-slate-500 font-semibold uppercase">Misiones Superadas</div>
            <div className="text-base sm:text-lg font-mono font-bold text-[#002B49]">
              {completedCount} / {totalChallenges} ({progressPercentage}%)
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="text-[10px] text-slate-500 font-semibold uppercase">Experiencia Total</div>
            <div className="text-base sm:text-lg font-mono font-bold text-amber-600">
              {playerStats.xp} XP
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="text-[10px] text-slate-500 font-semibold uppercase">Rango Alcanzado</div>
            <div className="text-xs sm:text-sm font-bold text-blue-700 truncate">
              {rank.badge} · {rank.title}
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="text-[10px] text-slate-500 font-semibold uppercase">Medallas Desbloqueadas</div>
            <div className="text-base sm:text-lg font-mono font-bold text-emerald-600">
              {unlockedBadges.length} / {ACHIEVEMENTS.length}
            </div>
          </div>
        </div>

        {/* Unlocked Badges Icons */}
        {unlockedBadges.length > 0 && (
          <div className="my-4 flex flex-wrap items-center justify-center gap-2 max-w-xl mx-auto">
            {unlockedBadges.map((badge) => (
              <span
                key={badge.id}
                className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold flex items-center gap-1.5 shadow-2xs"
              >
                <span>{badge.icon}</span>
                <span>{badge.title}</span>
              </span>
            ))}
          </div>
        )}

        {/* Signatures & Seal */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <div className="text-xs text-slate-500 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Santa Fe, {currentDate}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              Código Verificación EIS: #{Math.abs(playerName.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)).toString(16).toUpperCase()}
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="w-36 border-b border-slate-400 mb-1" />
              <div className="text-[11px] font-bold text-slate-700">Docentes & Estudiantes</div>
              <div className="text-[10px] text-slate-500">Especialidad Programación EIS</div>
            </div>

            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#002B49] flex items-center justify-center text-[9px] font-extrabold uppercase text-[#002B49] rotate-[-12deg] bg-amber-50 shadow-inner p-1 leading-tight">
              Sello Oficial EIS UNL
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

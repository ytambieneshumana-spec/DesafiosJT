import React, { useState, useEffect, useMemo } from 'react';
import { CHALLENGES } from './data/challengesData';
import { LevelId, PlayerAvatar, PlayerStats } from './types';
import { AVATARS } from './data/gameData';
import { Navbar } from './components/Navbar';
import { LevelSelector } from './components/LevelSelector';
import { ChallengeCard } from './components/ChallengeCard';
import { TerminalSimulator } from './components/TerminalSimulator';
import { CheatSheetModal } from './components/CheatSheetModal';
import { EISSpecialtyInfo } from './components/EISSpecialtyInfo';
import { WorkshopCertificate } from './components/WorkshopCertificate';
import { HeroArcadeBanner } from './components/HeroArcadeBanner';
import { WorldQuestMap } from './components/WorldQuestMap';
import { ArcadeQuizMiniGame } from './components/ArcadeQuizMiniGame';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { soundEffects } from './utils/soundEffects';
import {
  Code2,
  Terminal,
  BookOpen,
  GraduationCap,
  Award,
  Sparkles,
  ExternalLink,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  Filter,
  Zap,
  Gamepad2,
  Trophy
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'challenges' | 'quiz' | 'terminal' | 'cheatsheet' | 'specialty' | 'certificate'>('challenges');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Player Profile Persistence
  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return localStorage.getItem('eis_player_name') || 'Gamer_EIS';
    } catch {
      return 'Gamer_EIS';
    }
  });

  const [currentAvatar, setCurrentAvatar] = useState<PlayerAvatar>(() => {
    try {
      const savedId = localStorage.getItem('eis_avatar_id');
      const found = AVATARS.find(a => a.id === savedId);
      return found || AVATARS[0];
    } catch {
      return AVATARS[0];
    }
  });

  // Completed challenges
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('eis_cpp_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Player Stats Persistence (Quiz points, games played)
  const [quizScore, setQuizScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('eis_quiz_score');
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [gamesPlayed, setGamesPlayed] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('eis_games_played');
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  // Calculate dynamic Player Stats
  const playerStats: PlayerStats = useMemo(() => {
    // XP: 150 XP per completed challenge + quiz score
    const challengeXp = completedIds.length * 150;
    const totalXp = challengeXp + quizScore;
    const streak = Math.min(completedIds.length, 10);
    return {
      xp: totalXp,
      streak: streak,
      quizScore: quizScore,
      arcadeGamesPlayed: gamesPlayed
    };
  }, [completedIds, quizScore, gamesPlayed]);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('eis_cpp_completed', JSON.stringify(completedIds));
    } catch {}
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('eis_player_name', playerName);
    } catch {}
  }, [playerName]);

  useEffect(() => {
    try {
      localStorage.setItem('eis_avatar_id', currentAvatar.id);
    } catch {}
  }, [currentAvatar]);

  useEffect(() => {
    try {
      localStorage.setItem('eis_quiz_score', quizScore.toString());
      localStorage.setItem('eis_games_played', gamesPlayed.toString());
    } catch {}
  }, [quizScore, gamesPlayed]);

  const handleToggleComplete = (id: string) => {
    setCompletedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleQuizScoreEarned = (xpEarned: number, score: number) => {
    setQuizScore(prev => prev + score);
    setGamesPlayed(prev => prev + 1);
  };

  // Filtered challenges
  const filteredChallenges = useMemo(() => {
    return CHALLENGES.filter((ch) => {
      const matchesLevel = selectedLevel === 'all' || ch.level === selectedLevel;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ch.title.toLowerCase().includes(q) ||
        ch.shortDesc.toLowerCase().includes(q) ||
        ch.conceptTag.toLowerCase().includes(q) ||
        ch.exampleText.toLowerCase().includes(q);
      return matchesLevel && matchesSearch;
    });
  }, [selectedLevel, searchQuery]);

  // Statistics
  const challengesCountByLevel = useMemo(() => {
    const counts: Record<LevelId, { total: number; completed: number }> = {
      1: { total: 0, completed: 0 },
      2: { total: 0, completed: 0 },
      3: { total: 0, completed: 0 },
      4: { total: 0, completed: 0 }
    };

    CHALLENGES.forEach(ch => {
      counts[ch.level].total += 1;
      if (completedIds.includes(ch.id)) {
        counts[ch.level].completed += 1;
      }
    });

    return counts;
  }, [completedIds]);

  const totalChallengesByLevel: Record<LevelId, number> = {
    1: challengesCountByLevel[1].total,
    2: challengesCountByLevel[2].total,
    3: challengesCountByLevel[3].total,
    4: challengesCountByLevel[4].total
  };

  return (
    <div className={`min-h-screen flex flex-col bg-slate-100/70 text-slate-900 ${isPresentationMode ? 'presentation-mode' : ''}`}>
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        completedCount={completedIds.length}
        totalChallenges={CHALLENGES.length}
        isPresentationMode={isPresentationMode}
        setIsPresentationMode={setIsPresentationMode}
        currentAvatar={currentAvatar}
        playerStats={playerStats}
        playerName={playerName}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* TAB 1: DESAFÍOS INTERACTIVOS (GAMING QUEST) */}
        {activeTab === 'challenges' && (
          <div className="space-y-6">
            {/* Hero Gaming Banner */}
            <HeroArcadeBanner
              currentAvatar={currentAvatar}
              playerStats={playerStats}
              completedCount={completedIds.length}
              totalChallenges={CHALLENGES.length}
              soundEnabled={soundEnabled}
              setSoundEnabled={setSoundEnabled}
              onOpenProfile={() => setIsProfileModalOpen(true)}
              onStartChallenges={() => {
                const element = document.getElementById('challenges-grid-section');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onStartQuiz={() => {
                setActiveTab('quiz');
              }}
            />

            {/* Visual World Quest Map */}
            <WorldQuestMap
              selectedLevel={selectedLevel === 'all' ? 1 : selectedLevel}
              onSelectLevel={(levelId) => {
                setSelectedLevel(levelId);
              }}
              completedIds={completedIds}
              totalChallengesByLevel={totalChallengesByLevel}
            />

            {/* Level Selector Filters */}
            <div id="challenges-grid-section">
              <LevelSelector
                selectedLevel={selectedLevel}
                setSelectedLevel={setSelectedLevel}
                completedIds={completedIds}
                challengesCountByLevel={challengesCountByLevel}
              />
            </div>

            {/* Filter status banner if active */}
            {(selectedLevel !== 'all' || searchQuery) && (
              <div className="p-3 bg-white border border-slate-200 rounded-2xl flex items-center justify-between text-xs text-slate-600 shadow-2xs">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#002B49]" />
                  <span>
                    Mostrando <strong>{filteredChallenges.length}</strong> de {CHALLENGES.length} desafíos
                    {selectedLevel !== 'all' && ` (Nivel ${selectedLevel})`}
                    {searchQuery && ` para "${searchQuery}"`}
                  </span>
                </div>
                <button
                  onClick={() => {
                    soundEffects.playClick();
                    setSelectedLevel('all');
                    setSearchQuery('');
                  }}
                  className="text-xs text-blue-700 hover:underline font-bold cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            )}

            {/* List of Challenge Cards */}
            {filteredChallenges.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-3xl border-2 border-slate-200 p-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-slate-800 text-base mb-1">No se encontraron desafíos</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                  No hay desafíos que coincidan con tu búsqueda. Prueba con términos como "par", "triángulo", "caramelos", o "primo".
                </p>
                <button
                  onClick={() => {
                    setSelectedLevel('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-[#002B49] text-white rounded-xl text-xs font-bold hover:bg-[#003d66] cursor-pointer"
                >
                  Ver todos los 20 desafíos
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredChallenges.map((challenge) => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    isCompleted={completedIds.includes(challenge.id)}
                    onToggleComplete={handleToggleComplete}
                    isPresentationMode={isPresentationMode}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ARCADE TRIVIA QUIZ */}
        {activeTab === 'quiz' && (
          <ArcadeQuizMiniGame onScoreEarned={handleQuizScoreEarned} />
        )}

        {/* TAB 3: TERMINAL SIMULATOR */}
        {activeTab === 'terminal' && <TerminalSimulator />}

        {/* TAB 4: CHEAT SHEET C++ */}
        {activeTab === 'cheatsheet' && <CheatSheetModal />}

        {/* TAB 5: ESPECIALIDAD EN LA EIS */}
        {activeTab === 'specialty' && <EISSpecialtyInfo />}

        {/* TAB 6: CERTIFICADO */}
        {activeTab === 'certificate' && (
          <WorkshopCertificate
            completedCount={completedIds.length}
            totalChallenges={CHALLENGES.length}
            completedIds={completedIds}
            currentAvatar={currentAvatar}
            playerStats={playerStats}
            playerName={playerName}
            setPlayerName={setPlayerName}
          />
        )}
      </main>

      {/* Player Profile & Achievements Modal */}
      <PlayerProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentAvatar={currentAvatar}
        onSelectAvatar={(avatar) => setCurrentAvatar(avatar)}
        playerStats={playerStats}
        playerName={playerName}
        setPlayerName={setPlayerName}
        completedIds={completedIds}
      />

      {/* Institutional Footer */}
      <footer className="bg-[#002B49] text-white border-t-4 border-[#D97706] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-slate-300">
            {/* Institution Brand */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xl shadow-md">
                  ⚡
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-sm uppercase tracking-tight">
                    Escuela Industrial Superior (EIS)
                  </h4>
                  <p className="text-[11px] text-sky-200 font-medium">
                    Universidad Nacional del Litoral · Anexa a la FIQ
                  </p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed font-sans text-xs max-w-lg">
                Jornadas de Promoción de la Especialidad Técnico en Programación. Plataforma gamificada interactiva para despertar vocaciones tecnológicas en jóvenes y estudiantes secundarios mediante C++.
              </p>
              <div className="pt-1 text-[11px] text-amber-400 font-semibold font-mono">
                116 años de educación técnica de excelencia (1909 - 2025)
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-2.5">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider text-amber-400">
                Secciones del Taller
              </h5>
              <ul className="space-y-1.5">
                <li>
                  <button onClick={() => { setActiveTab('challenges'); setSelectedLevel(1); }} className="hover:text-amber-300 transition-colors">
                    • Mundo 1: Calculópolis Básica
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('challenges'); setSelectedLevel(2); }} className="hover:text-amber-300 transition-colors">
                    • Mundo 2: Laberinto de Decisiones
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('challenges'); setSelectedLevel(3); }} className="hover:text-amber-300 transition-colors">
                    • Mundo 3: Vórtice de Bucles
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('challenges'); setSelectedLevel(4); }} className="hover:text-amber-300 transition-colors">
                    • Mundo 4: Bóveda de Acertijos
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('quiz')} className="hover:text-amber-300 transition-colors text-cyan-300 font-semibold">
                    • Trivia Relámpago C++ ⚡
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Location */}
            <div className="space-y-2.5">
              <h5 className="font-bold text-white text-xs uppercase tracking-wider text-amber-400">
                Ubicación & Contacto
              </h5>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Junín 2850, S3000 Santa Fe, Argentina</span>
                </div>
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a href="https://www.eis.unl.edu.ar/" target="_blank" rel="noreferrer" className="hover:text-white underline">
                    www.eis.unl.edu.ar
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <div>
              © Escuela Industrial Superior - Universidad Nacional del Litoral
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Especialidad Técnico en Programación</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

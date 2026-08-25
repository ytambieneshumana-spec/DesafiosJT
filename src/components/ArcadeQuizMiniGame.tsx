import React, { useState, useEffect, useRef } from 'react';
import { ARCADE_QUIZ_QUESTIONS } from '../data/gameData';
import { QuizQuestion } from '../types';
import {
  Zap,
  RotateCcw,
  Trophy,
  CheckCircle2,
  XCircle,
  Timer,
  Sparkles,
  Flame,
  ArrowRight,
  HelpCircle,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/soundEffects';

interface ArcadeQuizMiniGameProps {
  onScoreEarned: (xpEarned: number, score: number) => void;
}

export const ArcadeQuizMiniGame: React.FC<ArcadeQuizMiniGameProps> = ({ onScoreEarned }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(15);
  const [isGameFinished, setIsGameFinished] = useState<boolean>(false);
  const [userAnswersHistory, setUserAnswersHistory] = useState<{
    questionId: number;
    isCorrect: boolean;
    points: number;
  }[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentQ: QuizQuestion = ARCADE_QUIZ_QUESTIONS[currentIndex] || ARCADE_QUIZ_QUESTIONS[0];

  // Timer per question
  useEffect(() => {
    if (isAnswered || isGameFinished) return;

    setTimeLeft(15);
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isAnswered, isGameFinished]);

  const handleTimeOut = () => {
    setIsAnswered(true);
    setSelectedOption(-1);
    setCombo(1);
    soundEffects.playError();
    setUserAnswersHistory((prev) => [
      ...prev,
      { questionId: currentQ.id, isCorrect: false, points: 0 }
    ]);
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    if (timerRef.current) clearInterval(timerRef.current);

    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctIndex;

    if (isCorrect) {
      soundEffects.playSuccess();
      const pointsEarned = (100 + timeLeft * 10) * combo;
      setScore((s) => s + pointsEarned);
      setCombo((c) => Math.min(c + 1, 4));
      setUserAnswersHistory((prev) => [
        ...prev,
        { questionId: currentQ.id, isCorrect: true, points: pointsEarned }
      ]);
    } else {
      soundEffects.playError();
      setCombo(1);
      setUserAnswersHistory((prev) => [
        ...prev,
        { questionId: currentQ.id, isCorrect: false, points: 0 }
      ]);
    }
  };

  const handleNextQuestion = () => {
    soundEffects.playClick();
    if (currentIndex + 1 < ARCADE_QUIZ_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Finished all 10 questions!
      setIsGameFinished(true);
      soundEffects.playLevelUp();
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 }
      });
      const xpGained = Math.round(score / 5) + 200;
      onScoreEarned(xpGained, score);
    }
  };

  const handleRestart = () => {
    soundEffects.playClick();
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setCombo(1);
    setIsGameFinished(false);
    setUserAnswersHistory([]);
  };

  return (
    <div className="space-y-6">
      {/* Game Header Bar */}
      <div className="bg-[#002B49] text-white p-6 rounded-3xl shadow-xl border-4 border-[#D97706] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-extrabold text-2xl shadow-lg">
              <Zap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-amber-400 text-slate-950 tracking-wider">
                  Minijuego Arcade
                </span>
                <span className="text-xs text-sky-200 font-mono">10 Preguntas Relámpago</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
                Desafío Relámpago C++
              </h2>
            </div>
          </div>

          {/* Real-time score & combo badges */}
          <div className="flex items-center gap-3">
            {/* Combo */}
            <div className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-extrabold font-mono transition-all ${
              combo > 1
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 border-amber-300 animate-pulse scale-105'
                : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}>
              <Flame className="w-4 h-4" />
              <span>COMBO {combo}x</span>
            </div>

            {/* Score */}
            <div className="px-4 py-1.5 rounded-xl bg-slate-950/90 border border-sky-600 text-amber-300 font-mono font-black text-sm sm:text-base shadow-inner">
              {score} PTS
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Screen */}
      {!isGameFinished ? (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-lg p-6 sm:p-8 space-y-6 relative overflow-hidden">
          {/* Question progress and timer */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase font-mono">
              <span>Pregunta {currentIndex + 1} de {ARCADE_QUIZ_QUESTIONS.length}</span>
              <span className="text-slate-300">•</span>
              <span className="text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                {currentQ.category}
              </span>
            </div>

            {/* Countdown circular timer */}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold border transition-colors ${
              timeLeft <= 5
                ? 'bg-rose-100 text-rose-700 border-rose-300 animate-bounce'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}>
              <Timer className="w-3.5 h-3.5" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          {/* Time Bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ${
                timeLeft <= 5 ? 'bg-rose-500' : 'bg-[#002B49]'
              }`}
              style={{ width: `${(timeLeft / 15) * 100}%` }}
            />
          </div>

          {/* Question Statement */}
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-slate-900 leading-snug">
              {currentQ.question}
            </h3>

            {currentQ.codeSnippet && (
              <div className="bg-slate-950 text-sky-300 p-3.5 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                <code>{currentQ.codeSnippet}</code>
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let btnStyle = 'bg-slate-50 hover:bg-sky-50/70 border-slate-200 text-slate-800 hover:border-[#002B49]';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold shadow-md';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-500 text-white border-rose-600 font-bold shadow-md';
                } else {
                  btnStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-black/10 flex items-center justify-center font-mono font-bold text-xs">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>

                  {isAnswered && (
                    <div>
                      {isCorrect && <CheckCircle2 className="w-5 h-5 text-white" />}
                      {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-white" />}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation Box */}
          {isAnswered && (
            <div className={`p-4 rounded-2xl border space-y-2 animate-in fade-in duration-300 ${
              selectedOption === currentQ.correctIndex
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-sm">
                  {selectedOption === currentQ.correctIndex ? (
                    <>
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span>¡Respuesta Correcta! (+{ (100 + timeLeft * 10) * combo } PTS)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>{selectedOption === -1 ? '¡Tiempo agotado!' : '¡Respuesta Incorrecta!'}</span>
                    </>
                  )}
                </div>

                <button
                  onClick={handleNextQuestion}
                  className="px-4 py-2 bg-[#002B49] hover:bg-[#003d66] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <span>{currentIndex + 1 === ARCADE_QUIZ_QUESTIONS.length ? 'Ver Resultados' : 'Siguiente'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs leading-relaxed opacity-90">
                <strong>Explicación:</strong> {currentQ.explanation}
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Results Screen */
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-8 sm:p-12 text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center shadow-lg border-2 border-amber-300">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
              ¡Desafío Relámpago Completado!
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-[#002B49] uppercase">
              Puntaje Final: {score} Puntos
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              ¡Gran desempeño en la trivia de programación y pensamiento algorítmico de la EIS - UNL!
            </p>
          </div>

          {/* Summary Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="p-4 bg-slate-50 rounded-2xl border text-center">
              <span className="text-[11px] text-slate-500 font-semibold block uppercase">Aciertos</span>
              <span className="text-xl font-mono font-black text-emerald-600">
                {userAnswersHistory.filter(h => h.isCorrect).length} / {ARCADE_QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border text-center">
              <span className="text-[11px] text-slate-500 font-semibold block uppercase">XP Ganada</span>
              <span className="text-xl font-mono font-black text-amber-600">
                +{Math.round(score / 5) + 200} XP
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border text-center">
              <span className="text-[11px] text-slate-500 font-semibold block uppercase">Efectividad</span>
              <span className="text-xl font-mono font-black text-blue-600">
                {Math.round((userAnswersHistory.filter(h => h.isCorrect).length / ARCADE_QUIZ_QUESTIONS.length) * 100)}%
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-[#002B49] hover:bg-[#003d66] text-white font-bold rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>Jugar Otra Vez</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

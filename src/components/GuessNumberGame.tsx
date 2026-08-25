import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GuessNumberGame: React.FC = () => {
  const [secret, setSecret] = useState<number>(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState<string>('50');
  const [history, setHistory] = useState<{ guess: number; feedback: 'alto' | 'bajo' | 'correcto'; count: number }[]>([]);
  const [won, setWon] = useState<boolean>(false);

  const handleGuess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (won) return;

    const g = parseInt(guess, 10);
    if (isNaN(g) || g < 1 || g > 100) return;

    const count = history.length + 1;
    if (g > secret) {
      setHistory(prev => [{ guess: g, feedback: 'alto', count }, ...prev]);
    } else if (g < secret) {
      setHistory(prev => [{ guess: g, feedback: 'bajo', count }, ...prev]);
    } else {
      setHistory(prev => [{ guess: g, feedback: 'correcto', count }, ...prev]);
      setWon(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleReset = () => {
    setSecret(Math.floor(Math.random() * 100) + 1);
    setGuess('50');
    setHistory([]);
    setWon(false);
  };

  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-slate-100 font-sans">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 font-bold">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Minijuego C++: Adivina el Número Secreto (1 - 100)
        </span>
        <button
          onClick={handleReset}
          className="text-xs flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors py-1 px-2 rounded bg-slate-800 hover:bg-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Nuevo Juego
        </button>
      </div>

      {!won ? (
        <form onSubmit={handleGuess} className="flex flex-wrap items-center gap-2 mb-3">
          <div className="flex-1 min-w-[140px]">
            <input
              type="number"
              min={1}
              max={100}
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500"
              placeholder="Ingresa tu número..."
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg text-sm shadow transition-all cursor-pointer"
          >
            Probar Intento ({history.length + 1})
          </button>
        </form>
      ) : (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500 rounded-lg text-emerald-200 mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <div className="font-bold text-sm">¡¡FELICITACIONES!! Acertaste el {secret}</div>
              <div className="text-xs opacity-90">Completado en solo <strong>{history.length}</strong> {history.length === 1 ? 'intento' : 'intentos'}.</div>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded text-xs font-semibold"
          >
            Jugar de nuevo
          </button>
        </div>
      )}

      {/* History log */}
      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
        {history.length === 0 ? (
          <div className="text-xs text-slate-500 italic text-center py-2">
            Introduce un número y presiona "Probar Intento" para recibir pistas en tiempo real.
          </div>
        ) : (
          history.map((item, idx) => (
            <div
              key={idx}
              className={`p-2 rounded flex items-center justify-between text-xs font-mono border ${
                item.feedback === 'correcto'
                  ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300'
                  : item.feedback === 'alto'
                  ? 'bg-amber-950/30 border-amber-600/40 text-amber-300'
                  : 'bg-blue-950/30 border-blue-600/40 text-blue-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Intento #{item.count}:</span>
                <span className="font-bold text-white text-sm">{item.guess}</span>
              </div>
              <div className="flex items-center gap-1 font-semibold">
                {item.feedback === 'alto' && (
                  <>
                    <ArrowDown className="w-3.5 h-3.5" />
                    <span>Demasiado alto (prueba menor)</span>
                  </>
                )}
                {item.feedback === 'bajo' && (
                  <>
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Demasiado bajo (prueba mayor)</span>
                  </>
                )}
                {item.feedback === 'correcto' && (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>¡CORRECTO!</span>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { Challenge, ChallengeOutputResult } from '../types';
import {
  Code,
  Terminal,
  Lightbulb,
  CheckCircle2,
  Copy,
  Check,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowRight,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/soundEffects';
import { TriangleVisualizer } from './TriangleVisualizer';
import { CollatzVisualizer } from './CollatzVisualizer';
import { CashierVisualizer } from './CashierVisualizer';
import { FarmVisualizer } from './FarmVisualizer';
import { GuessNumberGame } from './GuessNumberGame';
import { PasswordCrackerVisualizer } from './PasswordCrackerVisualizer';

interface ChallengeCardProps {
  challenge: Challenge;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  isPresentationMode: boolean;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  isCompleted,
  onToggleComplete,
  isPresentationMode
}) => {
  // Initialize state with default input values
  const [formInputs, setFormInputs] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    challenge.inputs.forEach((input) => {
      initial[input.id] = input.defaultValue;
    });
    return initial;
  });

  const [activeSubTab, setActiveSubTab] = useState<'playground' | 'cpp' | 'terminal' | 'explanation'>('playground');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (id: string, value: any) => {
    setFormInputs((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleResetInputs = () => {
    const initial: Record<string, any> = {};
    challenge.inputs.forEach((input) => {
      initial[input.id] = input.defaultValue;
    });
    setFormInputs(initial);
  };

  // Run solver memoized based on inputs
  const result: ChallengeOutputResult = useMemo(() => {
    try {
      return challenge.solver(formInputs);
    } catch (e: any) {
      return {
        success: false,
        summary: 'Error al procesar los datos de entrada.',
        consoleLines: [{ type: 'warn', text: `Error: ${e?.message || 'Inesperado'}` }]
      };
    }
  }, [challenge, formInputs]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(challenge.cppCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCompleteClick = () => {
    if (!isCompleted) {
      soundEffects.playLevelUp();
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.7 }
      });
    } else {
      soundEffects.playClick();
    }
    onToggleComplete(challenge.id);
  };

  const levelColorTag =
    challenge.level === 1 ? 'bg-sky-100 text-sky-800 border-sky-300' :
    challenge.level === 2 ? 'bg-blue-100 text-blue-800 border-blue-300' :
    challenge.level === 3 ? 'bg-indigo-100 text-indigo-800 border-indigo-300' :
    'bg-amber-100 text-amber-900 border-amber-300';

  return (
    <div
      id={`challenge-${challenge.id}`}
      className={`rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all overflow-hidden mb-6 ${
        isCompleted ? 'border-emerald-300/80 ring-2 ring-emerald-500/10' : 'border-slate-200'
      } ${isPresentationMode ? 'p-1 text-base' : ''}`}
    >
      {/* Top Banner & Header */}
      <div className="p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 flex-1 min-w-[240px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${levelColorTag}`}>
                Nivel {challenge.level}
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                {challenge.conceptTag}
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                • {challenge.difficulty}
              </span>
            </div>

            <h3 className={`font-bold text-slate-900 tracking-tight ${isPresentationMode ? 'text-2xl' : 'text-xl'}`}>
              {challenge.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {challenge.shortDesc}
            </p>
          </div>

          {/* Action Checkmark */}
          <button
            onClick={handleCompleteClick}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border shadow-sm ${
              isCompleted
                ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-white' : 'text-slate-400'}`} />
            <span>{isCompleted ? '¡Completado!' : 'Marcar como Resuelto'}</span>
          </button>
        </div>

        {/* Example & Hint Callout */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-sky-50/80 border border-sky-200/70 text-sky-950 flex items-start gap-2">
            <Info className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-sky-900 block">Ejemplo del Enunciado:</span>
              <span className="font-mono text-sky-800">{challenge.exampleText}</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-amber-950 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-900 block">Pista de Programación en C++:</span>
              <span className="text-amber-900/90">{challenge.hintText}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-200 bg-slate-50 px-4 sm:px-6 flex items-center justify-between overflow-x-auto gap-2">
        <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium py-2">
          <button
            onClick={() => setActiveSubTab('playground')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'playground'
                ? 'bg-white text-[#002B49] font-bold shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-emerald-600" />
            <span>Playground Interactivo</span>
          </button>

          <button
            onClick={() => setActiveSubTab('cpp')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'cpp'
                ? 'bg-white text-[#002B49] font-bold shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-blue-600" />
            <span>Código C++ Comentado</span>
          </button>

          <button
            onClick={() => setActiveSubTab('terminal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'terminal'
                ? 'bg-white text-[#002B49] font-bold shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-600" />
            <span>Simulación Terminal</span>
          </button>

          <button
            onClick={() => setActiveSubTab('explanation')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'explanation'
                ? 'bg-white text-[#002B49] font-bold shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Paso a Paso</span>
          </button>
        </div>

        {activeSubTab === 'cpp' && (
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600 font-bold">¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copiar C++</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Tab Content */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: PLAYGROUND INTERACTIVO */}
        {activeSubTab === 'playground' && (
          <div className="space-y-5">
            {/* If challenge is guess game (Challenge 15), show custom game */}
            {challenge.id === 'adivinar-pistas' ? (
              <GuessNumberGame />
            ) : (
              <>
                {/* Inputs area */}
                <div className="bg-slate-50/90 border border-slate-200 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Ingreso de datos en tiempo real (Equivalente a std::cin en C++):
                    </span>
                    <button
                      onClick={handleResetInputs}
                      className="flex items-center gap-1 text-slate-500 hover:text-[#002B49] transition-colors"
                      title="Restablecer valores iniciales"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Restablecer</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {challenge.inputs.map((inp) => (
                      <div key={inp.id} className="space-y-1">
                        <label className="block text-xs font-medium text-slate-700">
                          {inp.label}
                        </label>
                        {inp.type === 'select' ? (
                          <select
                            value={formInputs[inp.id]}
                            onChange={(e) => handleInputChange(inp.id, e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-[#002B49] focus:ring-1 focus:ring-[#002B49]"
                          >
                            {inp.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="number"
                            min={inp.min}
                            max={inp.max}
                            step={inp.step || 1}
                            placeholder={inp.placeholder}
                            value={formInputs[inp.id] ?? ''}
                            onChange={(e) => handleInputChange(inp.id, e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-[#002B49] focus:ring-1 focus:ring-[#002B49]"
                          />
                        )}
                        {inp.helperText && (
                          <span className="text-[10px] text-slate-400 block">{inp.helperText}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result Box */}
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    result.success
                      ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50/70 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${result.success ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider opacity-80">
                      Resultado del Algoritmo C++:
                    </span>
                  </div>
                  <div className={`font-bold leading-snug ${isPresentationMode ? 'text-lg' : 'text-base'}`}>
                    {result.summary}
                  </div>

                  {/* Details table if present */}
                  {result.details && Object.keys(result.details).length > 0 && (
                    <div className="mt-3 pt-3 border-t border-current/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs font-mono">
                      {Object.entries(result.details).map(([key, val]) => (
                        <div key={key} className="bg-white/80 p-2 rounded-lg border border-current/10">
                          <div className="text-[10px] opacity-70 uppercase font-sans font-semibold">{key}</div>
                          <div className="font-bold text-slate-900">{String(val)}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Specialized Visualizers */}
                {challenge.id === 'triangulo-posible' && result.visualData && (
                  <TriangleVisualizer
                    a={result.visualData.a}
                    b={result.visualData.b}
                    c={result.visualData.c}
                    esValido={result.visualData.esPosible}
                  />
                )}

                {challenge.id === 'clasificador-triangulos' && result.visualData && (
                  <TriangleVisualizer
                    a={result.visualData.a}
                    b={result.visualData.b}
                    c={result.visualData.c}
                    tipo={result.visualData.tipo}
                    esValido={true}
                  />
                )}

                {challenge.id === 'camino-hasta-uno' && result.visualData && (
                  <CollatzVisualizer
                    sequence={result.visualData.sequence}
                    steps={result.visualData.steps}
                    start={result.visualData.start}
                    maxVal={result.visualData.maxVal}
                  />
                )}

                {challenge.id === 'cajero-logico' && result.visualData && (
                  <CashierVisualizer
                    b10000={result.visualData.b10000}
                    b2000={result.visualData.b2000}
                    b1000={result.visualData.b1000}
                    b500={result.visualData.b500}
                    b100={result.visualData.b100}
                    monto={result.visualData.m}
                    totalBilletes={result.visualData.totalBilletes}
                  />
                )}

                {challenge.id === 'patas-granja' && result.visualData && (
                  <FarmVisualizer
                    gallinas={result.visualData.gallinas}
                    conejos={result.visualData.conejos}
                    totalAnimales={result.visualData.A}
                    totalPatas={result.visualData.P}
                  />
                )}

                {challenge.id === 'contrasena-numerica' && result.visualData && (
                  <PasswordCrackerVisualizer soluciones={result.visualData.soluciones} />
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 2: CÓDIGO C++ OFICIAL */}
        {activeSubTab === 'cpp' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Archivo: <strong>{challenge.cppFileName}</strong></span>
              <span>Estándar: C++17 / C++20</span>
            </div>

            <div className="bg-[#0b132b] text-slate-100 p-4 sm:p-5 rounded-xl border border-slate-800 shadow-inner overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
              <pre className="text-sky-300">
                <code>{challenge.cppCode}</code>
              </pre>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 flex items-start gap-2">
              <Code className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>¿Cómo probar este código en tu computadora?</strong> Puedes compilarlo con cualquier entorno que uses en la EIS como <strong>Code::Blocks</strong>, <strong>Dev-C++</strong>, <strong>VS Code con GCC/G++</strong> o directamente en línea en <a href="https://www.onlinegdb.com/online_c++_compiler" target="_blank" rel="noreferrer" className="text-blue-600 underline font-semibold">OnlineGDB C++</a>.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SIMULACIÓN TERMINAL */}
        {activeSubTab === 'terminal' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Terminal GNU/Linux Bash simulada con G++
              </span>
              <span>$ ./app</span>
            </div>

            <div className="bg-slate-950 text-slate-100 p-4 sm:p-5 rounded-xl border border-slate-800 font-mono text-xs sm:text-sm space-y-1.5 shadow-2xl">
              {result.consoleLines.map((line, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  {line.type === 'system' && <span className="text-slate-500 select-none">#</span>}
                  {line.type === 'input' && <span className="text-cyan-400 select-none">?</span>}
                  {line.type === 'output' && <span className="text-slate-400 select-none">&gt;</span>}
                  {line.type === 'success' && <span className="text-emerald-400 select-none">✔</span>}
                  {line.type === 'warn' && <span className="text-amber-400 select-none">⚠</span>}

                  <span
                    className={`${
                      line.type === 'system' ? 'text-slate-500 font-semibold' :
                      line.type === 'input' ? 'text-cyan-300 font-medium' :
                      line.type === 'success' ? 'text-emerald-400 font-bold' :
                      line.type === 'warn' ? 'text-rose-400 font-bold' :
                      line.type === 'info' ? 'text-amber-300 font-semibold' : 'text-slate-200'
                    }`}
                  >
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="pt-2 text-slate-600 text-[11px] flex items-center gap-1 border-t border-slate-900 mt-2">
                <span>[Proceso finalizado con código de salida 0 (0x0)]</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PASO A PASO EXPLICATIVO */}
        {activeSubTab === 'explanation' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-700">
              Desglose lógico del algoritmo implementado para {challenge.title}:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {challenge.algorithmSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 transition-all space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#002B49] text-white text-xs font-bold flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">
                      {step.title}
                    </h4>
                  </div>
                  <div className="bg-slate-900 text-cyan-300 px-2.5 py-1.5 rounded font-mono text-[11px]">
                    {step.formulaOrCode}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

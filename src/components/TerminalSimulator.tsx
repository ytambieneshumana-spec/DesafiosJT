import React, { useState, useEffect, useRef } from 'react';
import { CHALLENGES } from '../data/challengesData';
import { Challenge } from '../types';
import { Terminal, Play, RotateCcw, Copy, Check, Sparkles, HelpCircle } from 'lucide-react';

export const TerminalSimulator: React.FC = () => {
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>(CHALLENGES[0].id);
  const [terminalInputs, setTerminalInputs] = useState<Record<string, string>>({});
  const [logs, setLogs] = useState<{ text: string; color: string; prefix?: string }[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const currentChallenge: Challenge = CHALLENGES.find(c => c.id === selectedChallengeId) || CHALLENGES[0];

  // Set default inputs whenever challenge changes
  useEffect(() => {
    const initInputs: Record<string, string> = {};
    currentChallenge.inputs.forEach(inp => {
      initInputs[inp.id] = String(inp.defaultValue);
    });
    setTerminalInputs(initInputs);

    // Initial terminal greeting
    setLogs([
      { text: `Compilando ${currentChallenge.cppFileName} con GCC 13.2 (C++20)...`, color: 'text-slate-400', prefix: '$' },
      { text: 'g++ -O2 -Wall main.cpp -o main_app', color: 'text-cyan-400', prefix: '$' },
      { text: 'Compilación exitosa sin advertencias. Ejecutando ./main_app...', color: 'text-emerald-400', prefix: '✔' },
      { text: `--- ${currentChallenge.title.toUpperCase()} (EIS - UNL) ---`, color: 'text-amber-300', prefix: 'ℹ' },
      { text: 'Presiona "Ejecutar en Terminal" para interactuar con cin >> y cout <<.', color: 'text-slate-300', prefix: '>' }
    ]);
  }, [selectedChallengeId]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleRun = () => {
    setIsRunning(true);
    const parsedInputs: Record<string, any> = {};
    currentChallenge.inputs.forEach(inp => {
      parsedInputs[inp.id] = terminalInputs[inp.id] ?? inp.defaultValue;
    });

    const res = currentChallenge.solver(parsedInputs);

    // Build realistic step sequence
    const newLogs = [
      { text: `g++ -std=c++20 ${currentChallenge.cppFileName} -o app && ./app`, color: 'text-cyan-400', prefix: '$' },
      { text: `--- ${currentChallenge.title.toUpperCase()} (ESCUELA INDUSTRIAL SUPERIOR - UNL) ---`, color: 'text-amber-300', prefix: '' }
    ];

    currentChallenge.inputs.forEach(inp => {
      newLogs.push({
        text: `cin >> ${inp.name}; [Valor ingresado por teclado: ${parsedInputs[inp.id]}]`,
        color: 'text-sky-300 font-bold',
        prefix: '?'
      });
    });

    res.consoleLines.forEach(cl => {
      if (cl.type === 'system') return;
      let col = 'text-slate-200';
      if (cl.type === 'success') col = 'text-emerald-400 font-bold';
      if (cl.type === 'warn') col = 'text-rose-400 font-bold';
      if (cl.type === 'info') col = 'text-amber-300 font-semibold';
      if (cl.type === 'output') col = 'text-slate-300';
      newLogs.push({ text: cl.text, color: col, prefix: '>' });
    });

    newLogs.push({
      text: `[Proceso C++ terminado con código de salida 0 (0x0) en 0.002s]`,
      color: 'text-slate-500 text-xs',
      prefix: 'ℹ'
    });

    setLogs(newLogs);
    setIsRunning(false);
  };

  const handleClear = () => {
    setLogs([
      { text: 'Terminal reiniciada.', color: 'text-slate-500', prefix: '$' }
    ]);
  };

  const handleCopyLogs = () => {
    const textToCopy = logs.map(l => `${l.prefix ? l.prefix + ' ' : ''}${l.text}`).join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#002B49] text-white p-6 rounded-2xl shadow-md border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-amber-500 text-slate-950 rounded-xl font-bold">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Simulador de Consola Terminal C++
            </h2>
            <p className="text-xs sm:text-sm text-sky-200">
              Experimenta la ejecución directa de programas C++ con lectura de teclado (cin) y salida estándar (cout) como en los laboratorios de la EIS.
            </p>
          </div>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Challenge Selector & Inputs */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              1. Seleccionar Desafío C++:
            </label>
            <select
              value={selectedChallengeId}
              onChange={(e) => setSelectedChallengeId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002B49] focus:ring-1 focus:ring-[#002B49]"
            >
              {CHALLENGES.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  Nivel {ch.level}: {ch.title} ({ch.conceptTag})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
            <span className="font-bold text-slate-900 block mb-1">Enunciado:</span>
            {currentChallenge.fullDesc}
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              2. Parámetros de Entrada (cin &gt;&gt;):
            </label>
            {currentChallenge.inputs.map((inp) => (
              <div key={inp.id} className="space-y-1">
                <label className="block text-xs font-medium text-slate-700">
                  {inp.label}
                </label>
                {inp.type === 'select' ? (
                  <select
                    value={terminalInputs[inp.id] ?? inp.defaultValue}
                    onChange={(e) => setTerminalInputs(prev => ({ ...prev, [inp.id]: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono"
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
                    value={terminalInputs[inp.id] ?? inp.defaultValue}
                    onChange={(e) => setTerminalInputs(prev => ({ ...prev, [inp.id]: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:border-[#002B49]"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="flex-1 py-2.5 px-4 bg-[#002B49] hover:bg-[#003d66] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Ejecutar en Terminal</span>
            </button>
            <button
              onClick={handleClear}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-medium transition-colors"
              title="Limpiar pantalla"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Simulated Black Linux/UNIX C++ Console */}
        <div className="lg:col-span-2 flex flex-col bg-[#0b0f19] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden min-h-[460px]">
          {/* Terminal Window Header Bar */}
          <div className="bg-[#161f30] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-sm" />
              <span className="ml-2 text-xs font-mono text-slate-300 font-semibold">
                eis-alumno@lab-programacion: ~/cpp_challenges/{currentChallenge.cppFileName}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLogs}
                className="text-slate-400 hover:text-white text-xs flex items-center gap-1 font-mono transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar Salida'}</span>
              </button>
            </div>
          </div>

          {/* Terminal Screen Body */}
          <div className="flex-1 p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-2 overflow-y-auto max-h-[500px] leading-relaxed">
            {logs.map((line, idx) => (
              <div key={idx} className="flex items-start gap-2">
                {line.prefix && (
                  <span className="text-slate-500 select-none font-bold">
                    {line.prefix}
                  </span>
                )}
                <span className={line.color}>{line.text}</span>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal status bar */}
          <div className="bg-[#111827] px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>G++ 13.2.0 · Linux x86_64 · EIS-UNL Taller</span>
            </div>
            <span className="text-slate-500">UTF-8 · LF</span>
          </div>
        </div>
      </div>
    </div>
  );
};

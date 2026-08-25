import React, { useState } from 'react';
import {
  BookOpen,
  Code2,
  Terminal,
  HelpCircle,
  Copy,
  Check,
  Cpu,
  Layers,
  Sparkles,
  GitBranch,
  Repeat
} from 'lucide-react';

export const CheatSheetModal: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('estructura');
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const categories = [
    { id: 'estructura', name: '1. Estructura Básica', icon: <Code2 className="w-4 h-4" /> },
    { id: 'tipos', name: '2. Tipos de Datos & Variables', icon: <Cpu className="w-4 h-4" /> },
    { id: 'io', name: '3. Entrada / Salida (cin & cout)', icon: <Terminal className="w-4 h-4" /> },
    { id: 'operadores', name: '4. Operadores & Resto (%)', icon: <Layers className="w-4 h-4" /> },
    { id: 'condicionales', name: '5. Condicionales (if / else)', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'bucles', name: '6. Bucles (while & for)', icon: <Repeat className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-[#002B49] text-white p-6 rounded-2xl shadow-md border border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500 text-slate-950 rounded-xl font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Hoja de Referencia Rápida C++ (Cheat Sheet)
            </h2>
            <p className="text-xs sm:text-sm text-sky-200">
              Sintaxis, conceptos clave y comandos esenciales utilizados en la Especialidad Técnico en Programación de la EIS - UNL.
            </p>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border shadow-xs ${
              activeCategory === cat.id
                ? 'bg-[#002B49] text-white border-[#002B49] ring-2 ring-amber-400/40'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat.icon}
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        {/* Category 1: Estructura Básica */}
        {activeCategory === 'estructura' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Estructura Mínima de un Programa en C++</h3>
              <p className="text-xs text-slate-500">
                Todo programa C++ comienza su ejecución en la función principal <code className="text-[#002B49] font-bold">main()</code>.
              </p>
            </div>

            <div className="relative bg-slate-950 text-slate-100 p-4 rounded-xl font-mono text-xs overflow-x-auto">
              <button
                onClick={() => handleCopy(`#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "¡Hola Mundo desde la EIS - UNL!" << endl;\n    return 0;\n}`, 'struct1')}
                className="absolute top-3 right-3 p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
              >
                {copiedSnippet === 'struct1' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <pre className="text-sky-300">
{`#include <iostream>  // Librería estándar para entrada y salida
using namespace std; // Permite usar 'cout' y 'cin' sin prefijo std::

int main() {
    // Aquí comienza la ejecución del programa
    cout << "¡Hola Mundo desde la EIS - UNL!" << endl;

    return 0; // Indica al sistema operativo que el programa finalizó con éxito
}`}
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border rounded-xl">
                <strong className="text-slate-900 block mb-1">#include &lt;iostream&gt;</strong>
                Importa las herramientas de consola para leer teclado y escribir en pantalla.
              </div>
              <div className="p-3 bg-slate-50 border rounded-xl">
                <strong className="text-slate-900 block mb-1">int main() &#123; ... &#125;</strong>
                Punto de entrada obligatorio donde el microprocesador inicia tu código.
              </div>
              <div className="p-3 bg-slate-50 border rounded-xl">
                <strong className="text-slate-900 block mb-1">return 0;</strong>
                Devuelve el código de estado 0 al sistema operativo confirmando éxito.
              </div>
            </div>
          </div>
        )}

        {/* Category 2: Tipos de Datos */}
        {activeCategory === 'tipos' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Tipos de Datos Fundamentales en C++</h3>
              <p className="text-xs text-slate-500">
                C++ es un lenguaje fuertemente tipado: cada variable debe declarar qué tipo de información almacena.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <code className="text-sm font-bold text-sky-700">int</code>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-mono">Números Enteros</span>
                </div>
                <p className="text-slate-600 mb-2">Almacena enteros positivos y negativos (-2.147.483.648 a 2.147.483.647).</p>
                <div className="bg-slate-900 text-cyan-300 p-2 rounded font-mono text-[11px]">int edad = 16; int patas = 32;</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <code className="text-sm font-bold text-blue-700">double / float</code>
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono">Decimales / Flotantes</span>
                </div>
                <p className="text-slate-600 mb-2">Números con coma o punto flotante de alta precisión.</p>
                <div className="bg-slate-900 text-cyan-300 p-2 rounded font-mono text-[11px]">double promedio = 9.75; double lado = 4.5;</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <code className="text-sm font-bold text-emerald-700">bool</code>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">Booleanos (true / false)</span>
                </div>
                <p className="text-slate-600 mb-2">Representa valores de verdad lógica: verdadero (true) o falso (false).</p>
                <div className="bg-slate-900 text-cyan-300 p-2 rounded font-mono text-[11px]">bool esBisiesto = true; bool esPar = false;</div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <code className="text-sm font-bold text-purple-700">string / char</code>
                  <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-mono">Texto y Caracteres</span>
                </div>
                <p className="text-slate-600 mb-2">Caracteres individuales (char) o cadenas de texto completas (string).</p>
                <div className="bg-slate-900 text-cyan-300 p-2 rounded font-mono text-[11px]">string nombre = "Escuela Industrial Superior";</div>
              </div>
            </div>
          </div>
        )}

        {/* Category 3: Entrada / Salida */}
        {activeCategory === 'io' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Entrada y Salida Estándar con cin y cout</h3>
              <p className="text-xs text-slate-500">
                Operadores de inserción <code className="font-bold">&lt;&lt;</code> y extracción <code className="font-bold">&gt;&gt;</code>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block text-sm">cout &lt;&lt; (Consola de Salida)</span>
                <p className="text-slate-600">Imprime texto, variables y saltos de línea (<code className="font-mono text-blue-700">endl</code> o <code className="font-mono text-blue-700">\n</code>).</p>
                <div className="bg-slate-900 text-sky-300 p-2.5 rounded font-mono text-[11px]">
                  cout &lt;&lt; "La suma es: " &lt;&lt; suma &lt;&lt; endl;
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block text-sm">cin &gt;&gt; (Lectura de Teclado)</span>
                <p className="text-slate-600">Espera que el usuario ingrese un valor y presione Enter para guardarlo en la variable.</p>
                <div className="bg-slate-900 text-sky-300 p-2.5 rounded font-mono text-[11px]">
                  int numero;<br/>
                  cin &gt;&gt; numero;
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category 4: Operadores & Resto */}
        {activeCategory === 'operadores' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Operadores Aritméticos, Relacionales y Lógicos</h3>
              <p className="text-xs text-slate-500">
                La base para resolver todos los desafíos del taller.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border space-y-1.5">
                <strong className="text-slate-900 block">Aritméticos:</strong>
                <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                  <li><span className="text-blue-600 font-bold">+</span> Suma: a + b</li>
                  <li><span className="text-blue-600 font-bold">-</span> Resta: a - b</li>
                  <li><span className="text-blue-600 font-bold">*</span> Multiplicación: a * b</li>
                  <li><span className="text-blue-600 font-bold">/</span> División: 7 / 2 = 3</li>
                  <li><span className="text-amber-600 font-bold">%</span> Resto (Módulo): 7 % 2 = 1</li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border space-y-1.5">
                <strong className="text-slate-900 block">Relacionales:</strong>
                <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                  <li><span className="text-indigo-600 font-bold">==</span> Igual que: a == b</li>
                  <li><span className="text-indigo-600 font-bold">!=</span> Distinto de: a != b</li>
                  <li><span className="text-indigo-600 font-bold">&lt;</span> Menor que: a &lt; b</li>
                  <li><span className="text-indigo-600 font-bold">&gt;</span> Mayor que: a &gt; b</li>
                  <li><span className="text-indigo-600 font-bold">&lt;=</span> Menor o igual: a &lt;= b</li>
                  <li><span className="text-indigo-600 font-bold">&gt;=</span> Mayor o igual: a &gt;= b</li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border space-y-1.5">
                <strong className="text-slate-900 block">Lógicos:</strong>
                <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                  <li><span className="text-emerald-600 font-bold">&amp;&amp;</span> AND (Y lógico): Ambas verdaderas</li>
                  <li><span className="text-emerald-600 font-bold">||</span> OR (O lógico): Al menos una verdadera</li>
                  <li><span className="text-emerald-600 font-bold">!</span> NOT (Negación): Invierte el valor de verdad</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Category 5: Condicionales */}
        {activeCategory === 'condicionales' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Estructuras Condicionales (if, else if, else)</h3>
              <p className="text-xs text-slate-500">
                Permiten bifurcar el flujo de ejecución evaluando expresiones lógicas.
              </p>
            </div>

            <div className="bg-slate-950 text-sky-300 p-4 rounded-xl font-mono text-xs">
              <pre>{`if (numero % 2 == 0) {
    cout << "El número es PAR." << endl;
} else if (numero % 5 == 0) {
    cout << "Es IMPAR pero múltiplo de 5." << endl;
} else {
    cout << "Es IMPAR genérico." << endl;
}`}</pre>
            </div>
          </div>
        )}

        {/* Category 6: Bucles */}
        {activeCategory === 'bucles' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Estructuras de Repetición (while y for)</h3>
              <p className="text-xs text-slate-500">
                Repite instrucciones mientras una condición sea verdadera o para un número determinado de pasos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-950 text-sky-300 rounded-xl font-mono">
                <span className="text-slate-400 block mb-1">// Bucle for (cuando sabemos la cantidad de vueltas)</span>
                <pre>{`for (int i = 1; i <= 10; i++) {
    cout << "Paso #" << i << endl;
}`}</pre>
              </div>

              <div className="p-3 bg-slate-950 text-sky-300 rounded-xl font-mono">
                <span className="text-slate-400 block mb-1">// Bucle while (mientras la condición sea verdadera)</span>
                <pre>{`while (numero > 0) {
    suma += numero % 10;
    numero /= 10;
}`}</pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

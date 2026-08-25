import { PlayerAvatar, Achievement, QuizQuestion } from '../types';

export const AVATARS: PlayerAvatar[] = [
  {
    id: 'cyber-bot',
    name: 'CyberBot 3000',
    role: 'Androide de Compilación',
    emoji: '🤖',
    bgGradient: 'from-cyan-500 to-blue-600',
    bonusTitle: 'Procesamiento Rápido'
  },
  {
    id: 'code-ninja',
    name: 'Ninja de Algoritmos',
    role: 'Hacker Sigiloso',
    emoji: '🥷',
    bgGradient: 'from-slate-700 to-slate-950',
    bonusTitle: 'Precisión Sintáctica'
  },
  {
    id: 'pixel-wizard',
    name: 'Mago del Código',
    role: 'Conjurador de Punteros',
    emoji: '🧙‍♂️',
    bgGradient: 'from-purple-600 to-indigo-800',
    bonusTitle: 'Magia Recursiva'
  },
  {
    id: 'gamer-cat',
    name: 'Gato Programador',
    role: 'Bug Hunter',
    emoji: '🐱‍💻',
    bgGradient: 'from-amber-500 to-orange-600',
    bonusTitle: 'Detector de Errores'
  },
  {
    id: 'neon-pilot',
    name: 'Piloto Cyberpunk',
    role: 'Explorador de Bucles',
    emoji: '🚀',
    bgGradient: 'from-pink-500 to-rose-600',
    bonusTitle: 'Velocidad de Reloj'
  },
  {
    id: 'industrial-tech',
    name: 'Técnico/a EIS',
    role: 'Futuro Egresado',
    emoji: '⚡',
    bgGradient: 'from-amber-400 to-yellow-600',
    bonusTitle: 'Orgullo Industrial'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_blood',
    title: 'Primer Algoritmo',
    desc: 'Completa tu primer desafío de C++.',
    icon: '🎯',
    xpBonus: 100,
    isUnlocked: (completed) => completed.length >= 1
  },
  {
    id: 'level1_master',
    title: 'Rey de Calculópolis',
    desc: 'Resuelve todos los desafíos del Nivel 1.',
    icon: '🧮',
    xpBonus: 250,
    isUnlocked: (completed) => ['num-escondido', 'reparto-justo', 'conversor-tiempo', 'num-invertido'].every(id => completed.includes(id))
  },
  {
    id: 'logic_expert',
    title: 'Maestro de Decisiones',
    desc: 'Resuelve al menos 4 desafíos del Nivel 2 (if/else).',
    icon: '⚡',
    xpBonus: 300,
    isUnlocked: (completed) => completed.filter(id => ['par-impar-especial', 'numero-medio', 'triangulo-posible', 'clasificador-triangulos', 'anio-bisiesto', 'ascensor-inteligente'].includes(id)).length >= 4
  },
  {
    id: 'loop_master',
    title: 'Dominador del Bucle',
    desc: 'Resuelve todos los desafíos del Nivel 3 (while/for).',
    icon: '🔄',
    xpBonus: 400,
    isUnlocked: (completed) => ['suma-cifras', 'numero-capicua', 'contador-divisores', 'es-primo', 'adivinar-pistas'].every(id => completed.includes(id))
  },
  {
    id: 'riddle_solver',
    title: 'Hacker de Acertijos',
    desc: 'Resuelve al menos 3 desafíos legendarios del Nivel 4.',
    icon: '🧩',
    xpBonus: 500,
    isUnlocked: (completed) => completed.filter(id => ['contrasena-numerica', 'patas-granja', 'numeros-amigos', 'camino-hasta-uno', 'cajero-logico'].includes(id)).length >= 3
  },
  {
    id: 'speed_quizzer',
    title: 'Cerebro Relámpago',
    desc: 'Obtén al menos 400 puntos en el Modo Arcade Relámpago.',
    icon: '🏆',
    xpBonus: 350,
    isUnlocked: (_completed, stats) => stats.quizScore >= 400
  },
  {
    id: 'eis_legend',
    title: 'Leyenda de la Industrial',
    desc: 'Completa los 20 desafíos del taller interactivo.',
    icon: '👑',
    xpBonus: 1000,
    isUnlocked: (completed) => completed.length >= 20
  }
];

export const ARCADE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'En C++, ¿qué operador calcula el RESTO de una división entera?',
    options: ['/', '%', '//', 'mod'],
    correctIndex: 1,
    explanation: 'El operador % (módulo) obtiene el resto. Ejemplo: 14 % 4 = 2.',
    category: 'Operadores',
    difficulty: 'Fácil'
  },
  {
    id: 2,
    question: 'Si tenemos "int a = 17 / 5;", ¿cuánto vale la variable "a"?',
    options: ['3.4', '3', '2', 'Error de sintaxis'],
    correctIndex: 1,
    explanation: 'Como ambas son variables tipo int, la división trunca los decimales y da exactamente 3.',
    category: 'Tipos de Datos',
    difficulty: 'Fácil'
  },
  {
    id: 3,
    question: '¿Qué instrucción se usa en C++ para leer datos ingresados por teclado?',
    options: ['cout <<', 'cin >>', 'input()', 'readln()'],
    correctIndex: 1,
    explanation: 'cin >> extrae lo que el usuario tipea y lo almacena en la variable indicada.',
    category: 'Entrada y Salida',
    difficulty: 'Fácil'
  },
  {
    id: 4,
    question: '¿Cuál es el resultado de la expresión lógica: (5 > 2) && (10 == 3)?',
    options: ['true (verdadero)', 'false (falso)', 'undefined', '15'],
    correctIndex: 1,
    explanation: 'El operador && (AND) requiere que AMBAS condiciones sean verdaderas. Como 10 == 3 es falso, el resultado final es false.',
    category: 'Lógica Booleana',
    difficulty: 'Medio'
  },
  {
    id: 5,
    question: '¿Cuántas veces se ejecutará este bucle: "for(int i=0; i<5; i++)"?',
    options: ['4 veces', '5 veces (para i = 0, 1, 2, 3, 4)', '6 veces', 'Infinitas veces'],
    correctIndex: 1,
    explanation: 'Se ejecuta para los valores 0, 1, 2, 3 y 4. Al llegar a 5 la condición (5 < 5) es falsa y termina.',
    category: 'Bucles',
    difficulty: 'Medio'
  },
  {
    id: 6,
    question: 'Un número es PAR si cumple la siguiente condición en C++:',
    options: ['num / 2 == 1', 'num % 2 == 0', 'num == par', 'num % 10 == 2'],
    correctIndex: 1,
    explanation: 'Si el resto de dividir por 2 es cero (num % 2 == 0), significa que es un múltiplo exacto de 2 (par).',
    category: 'Aritmética Lógica',
    difficulty: 'Fácil'
  },
  {
    id: 7,
    question: 'En la EIS, ¿en qué año de la carrera secundaria se cursan materias específicas de programación?',
    options: ['Solo en el último mes', 'A partir del Ciclo Técnico Superior', 'Nunca, solo teoría', 'En el posgrado'],
    correctIndex: 1,
    explanation: 'En la Escuela Industrial Superior, la formación técnica y de programación se profundiza a lo largo del Ciclo Técnico en laboratorios reales.',
    category: 'Vida EIS',
    difficulty: 'Fácil'
  },
  {
    id: 8,
    question: '¿Qué número sigue en la secuencia de Collatz si comenzamos en 6 (par: n/2, impar: 3n+1)?',
    options: ['3', '19', '12', '1'],
    correctIndex: 0,
    explanation: 'Como 6 es par, la regla indica dividir por 2: 6 / 2 = 3.',
    category: 'Algoritmos & Acertijos',
    difficulty: 'Medio'
  },
  {
    id: 9,
    question: 'Si un triángulo tiene lados a=3, b=4 y c=10, ¿es posible construirlo?',
    options: ['Sí, es escaleno', 'No, porque 3 + 4 = 7 que no supera a 10', 'Sí, es rectángulo', 'Depende de los ángulos'],
    correctIndex: 1,
    explanation: 'La desigualdad triangular exige que la suma de dos lados cualesquiera sea estrictamente mayor que el tercero.',
    category: 'Geometría & Lógica',
    difficulty: 'Difícil'
  },
  {
    id: 10,
    question: '¿Qué imprime: "cout << (123 % 10) << (123 / 10 % 10);"?',
    options: ['32', '123', '3', '21'],
    correctIndex: 0,
    explanation: '123 % 10 extrae las unidades (3), y 123 / 10 da 12, que con % 10 extrae las decenas (2). Consecutivamente imprime "32".',
    category: 'Descomposición Numérica',
    difficulty: 'Difícil'
  }
];

export function getRankTitle(xp: number): { title: string; badge: string; color: string; nextXp: number } {
  if (xp < 200) {
    return { title: 'Aspirante / Novato C++', badge: 'Lv. 1', color: 'text-sky-400 bg-sky-950 border-sky-600', nextXp: 200 };
  } else if (xp < 600) {
    return { title: 'Aprendiz de Algoritmos', badge: 'Lv. 2', color: 'text-blue-400 bg-blue-950 border-blue-600', nextXp: 600 };
  } else if (xp < 1200) {
    return { title: 'Programador Junior EIS', badge: 'Lv. 3', color: 'text-indigo-400 bg-indigo-950 border-indigo-600', nextXp: 1200 };
  } else if (xp < 2000) {
    return { title: 'Hacker de Bucles', badge: 'Lv. 4', color: 'text-purple-400 bg-purple-950 border-purple-600', nextXp: 2000 };
  } else if (xp < 3200) {
    return { title: 'Mago de Estructuras', badge: 'Lv. 5', color: 'text-amber-400 bg-amber-950 border-amber-500', nextXp: 3200 };
  } else {
    return { title: 'Leyenda de la Industrial', badge: 'Lv. MAX', color: 'text-emerald-300 bg-emerald-950 border-emerald-400', nextXp: 5000 };
  }
}

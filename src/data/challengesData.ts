import { Challenge, LevelInfo, LevelId } from '../types';

export const LEVELS_DATA: Record<LevelId, LevelInfo> = {
  1: {
    id: 1,
    title: 'Nivel 1: Cálculos Básicos',
    worldName: 'Mundo 1: Calculópolis',
    bannerTag: 'Fundamentos Aritméticos',
    subtitle: 'Variables, operadores aritméticos, división entera (/) y resto (%)',
    badge: 'Fundamentos',
    color: {
      bg: 'bg-sky-50',
      border: 'border-sky-300',
      text: 'text-sky-900',
      accent: 'text-sky-700',
      badgeBg: 'bg-sky-100 text-sky-800 border-sky-300'
    },
    description: 'Aprende los primeros pasos en C++ descomponiendo problemas con fórmulas matemáticas directas, lectura de datos por teclado con cin y salida por consola con cout.',
    topics: ['#include <iostream>', 'cin >> & cout <<', 'Variables int', 'Operadores +, -, *, /, %']
  },
  2: {
    id: 2,
    title: 'Nivel 2: Decisiones Lógicas',
    worldName: 'Mundo 2: Laberinto de Decisiones',
    bannerTag: 'Caminos Lógicos & if/else',
    subtitle: 'Condicionales if, else if, else y operadores lógicos (&&, ||, !)',
    badge: 'Control de Flujo',
    color: {
      bg: 'bg-blue-50',
      border: 'border-blue-300',
      text: 'text-blue-900',
      accent: 'text-blue-700',
      badgeBg: 'bg-blue-100 text-blue-800 border-blue-300'
    },
    description: 'Enseña a la computadora a tomar caminos y decisiones según condiciones lógicas, comparaciones y validaciones matemáticas.',
    topics: ['if / else if / else', 'Operadores de comparación (==, !=, <, >, <=, >=)', 'Operadores lógicos (&&, ||, !)', 'Condiciones anidadas']
  },
  3: {
    id: 3,
    title: 'Nivel 3: Lógica con Repeticiones',
    worldName: 'Mundo 3: Vórtice de Bucles',
    bannerTag: 'Iteración & Repetición',
    subtitle: 'Bucles while y for, acumuladores, contadores y algoritmos iterativos',
    badge: 'Bucles & Iteración',
    color: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-300',
      text: 'text-indigo-900',
      accent: 'text-indigo-700',
      badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-300'
    },
    description: 'Domina los bucles para procesar secuencias numéricas, descomponer cifras dinámicamente y crear minijuegos interactivos paso a paso.',
    topics: ['Bucle while', 'Bucle for', 'Contadores y acumuladores', 'Banderas booleanas (bool)']
  },
  4: {
    id: 4,
    title: 'Nivel 4: Desafíos Tipo Acertijo',
    worldName: 'Mundo 4: Bóveda de Acertijos',
    bannerTag: 'Algoritmos & Hackeo de Mente',
    subtitle: 'Resolución de problemas complejos, optimización y pensamiento computacional',
    badge: 'Ingenio & Algoritmos',
    color: {
      bg: 'bg-amber-50',
      border: 'border-amber-300',
      text: 'text-amber-950',
      accent: 'text-amber-700',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-300'
    },
    description: 'Pon a prueba tu pensamiento lógico resolviendo acertijos matemáticos, sistemas de ecuaciones lineales, conjeturas numéricas y algoritmos de optimización.',
    topics: ['Sistemas de ecuaciones', 'Algoritmos voraces (Greedy)', 'Conjetura de Collatz', 'Fuerza bruta y búsqueda exhaustiva']
  }
};

export const CHALLENGES: Challenge[] = [
  // ==========================================
  // NIVEL 1: CÁLCULOS BÁSICOS
  // ==========================================
  {
    id: 'num-escondido',
    level: 1,
    title: 'El número escondido',
    shortDesc: 'Ingresar un número de dos cifras y mostrar la suma de sus dígitos.',
    fullDesc: 'Un clásico de la programación para entender cómo descomponer un número entero en sus dígitos posicionales utilizando la división entera (/ 10) y el operador resto (% 10).',
    conceptTag: 'División entera y Módulo (%)',
    iconName: 'Calculator',
    difficulty: 'Básico',
    exampleText: '47 → 4 + 7 = 11',
    hintText: 'En C++, cuando divides dos enteros como 47 / 10 obtienes 4 (las decenas). Con 47 % 10 obtienes 7 (las unidades).',
    inputs: [
      {
        id: 'numero',
        name: 'numero',
        label: 'Número de dos cifras (10 - 99)',
        type: 'number',
        defaultValue: 47,
        min: 10,
        max: 99,
        placeholder: 'Ej: 47',
        helperText: 'Ingresa un número entero entre 10 y 99.'
      }
    ],
    cppFileName: 'numero_escondido.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int numero;
    cout << "--- EL NÚMERO ESCONDIDO (EIS - UNL) ---" << endl;
    cout << "Ingrese un número de dos cifras: ";
    cin >> numero;

    // Validación básica
    if (numero < 10 || numero > 99) {
        cout << "Error: Debe ser un número de dos cifras (entre 10 y 99)." << endl;
        return 1;
    }

    // Descomposición posicional en C++
    int decenas = numero / 10;   // División entera (ej: 47 / 10 = 4)
    int unidades = numero % 10;  // Operador resto/módulo (ej: 47 % 10 = 7)
    int suma = decenas + unidades;

    cout << "\\n[RESULTADO]" << endl;
    cout << "Decenas: " << decenas << endl;
    cout << "Unidades: " << unidades << endl;
    cout << "Suma de los dígitos: " << decenas << " + " << unidades << " = " << suma << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Lectura de datos',
        formulaOrCode: 'cin >> numero;',
        description: 'Guardamos el valor ingresado por el usuario en una variable entera (int).'
      },
      {
        stepNumber: 2,
        title: 'Extraer las decenas',
        formulaOrCode: 'int decenas = numero / 10;',
        description: 'Al dividir enteros en C++, la parte decimal se descarta automáticamente. 47 / 10 = 4.'
      },
      {
        stepNumber: 3,
        title: 'Extraer las unidades',
        formulaOrCode: 'int unidades = numero % 10;',
        description: 'El operador módulo (%) nos da el resto de dividir por 10. 47 % 10 = 7.'
      },
      {
        stepNumber: 4,
        title: 'Calcular e imprimir la suma',
        formulaOrCode: 'int suma = decenas + unidades;',
        description: 'Sumamos ambas cifras y mostramos el resultado con cout.'
      }
    ],
    solver: (inputs) => {
      const num = parseInt(inputs.numero, 10);
      if (isNaN(num) || num < 10 || num > 99) {
        return {
          success: false,
          summary: 'Por favor ingresa un número válido de dos cifras (10 al 99).',
          consoleLines: [
            { type: 'system', text: '$ ./numero_escondido' },
            { type: 'input', text: `Ingrese un número de dos cifras: ${inputs.numero}` },
            { type: 'warn', text: 'Error: El número debe estar entre 10 y 99.' }
          ]
        };
      }
      const decenas = Math.floor(num / 10);
      const unidades = num % 10;
      const suma = decenas + unidades;

      return {
        success: true,
        summary: `Para ${num}: ${decenas} + ${unidades} = ${suma}`,
        details: {
          'Número original': num,
          'Cifra de decenas': decenas,
          'Cifra de unidades': unidades,
          'Operación': `${decenas} + ${unidades}`,
          'Suma total': suma
        },
        consoleLines: [
          { type: 'system', text: '$ g++ numero_escondido.cpp -o app && ./app' },
          { type: 'info', text: '--- EL NÚMERO ESCONDIDO (EIS - UNL) ---' },
          { type: 'input', text: `Ingrese un número de dos cifras: ${num}` },
          { type: 'output', text: `Decenas: ${decenas}` },
          { type: 'output', text: `Unidades: ${unidades}` },
          { type: 'success', text: `>> Suma de los dígitos: ${decenas} + ${unidades} = ${suma}` }
        ]
      };
    }
  },
  {
    id: 'reparto-justo',
    level: 1,
    title: 'Reparto justo',
    shortDesc: 'Ingresar caramelos y estudiantes. Informar cuántos recibe cada uno y cuántos sobran.',
    fullDesc: 'Aprende cómo la división entera y el residuo resuelven problemas cotidianos de distribución equitativa de recursos sin fracciones.',
    conceptTag: 'Cociente y Resto (/ y %)',
    iconName: 'Gift',
    difficulty: 'Básico',
    exampleText: '50 caramelos entre 6 estudiantes → 8 caramelos c/u, sobran 2',
    hintText: 'Usa `caramelos / estudiantes` para la porción entera y `caramelos % estudiantes` para el sobrante.',
    inputs: [
      {
        id: 'caramelos',
        name: 'caramelos',
        label: 'Cantidad total de caramelos',
        type: 'number',
        defaultValue: 50,
        min: 0,
        max: 10000,
        placeholder: 'Ej: 50'
      },
      {
        id: 'estudiantes',
        name: 'estudiantes',
        label: 'Cantidad de estudiantes',
        type: 'number',
        defaultValue: 6,
        min: 1,
        max: 500,
        placeholder: 'Ej: 6'
      }
    ],
    cppFileName: 'reparto_justo.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int caramelos, estudiantes;
    cout << "--- REPARTO JUSTO (EIS - UNL) ---" << endl;
    cout << "Ingrese la cantidad de caramelos: ";
    cin >> caramelos;
    cout << "Ingrese la cantidad de estudiantes: ";
    cin >> estudiantes;

    if (estudiantes <= 0) {
        cout << "Error: La cantidad de estudiantes debe ser mayor a 0." << endl;
        return 1;
    }

    int porEstudiante = caramelos / estudiantes;
    int sobran = caramelos % estudiantes;

    cout << "\\n[RESULTADO DEL REPARTO]" << endl;
    cout << "Cada estudiante recibe: " << porEstudiante << " caramelos." << endl;
    cout << "Caramelos sobrantes en la bolsa: " << sobran << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Entrada de datos y validación',
        formulaOrCode: 'cin >> caramelos >> estudiantes;',
        description: 'Verificamos que la cantidad de estudiantes sea estrictamente mayor a 0 para evitar división por cero.'
      },
      {
        stepNumber: 2,
        title: 'Calcular caramelos por alumno',
        formulaOrCode: 'int porEstudiante = caramelos / estudiantes;',
        description: 'La división entera nos da la cantidad exacta de caramelos enteros que recibe cada estudiante.'
      },
      {
        stepNumber: 3,
        title: 'Calcular el sobrante',
        formulaOrCode: 'int sobran = caramelos % estudiantes;',
        description: 'El operador módulo calcula lo que no se pudo repartir equitativamente.'
      }
    ],
    solver: (inputs) => {
      const c = parseInt(inputs.caramelos, 10);
      const e = parseInt(inputs.estudiantes, 10);
      if (isNaN(c) || isNaN(e) || c < 0 || e <= 0) {
        return {
          success: false,
          summary: 'La cantidad de estudiantes debe ser al menos 1 y los caramelos positivos.',
          consoleLines: [
            { type: 'system', text: '$ ./reparto_justo' },
            { type: 'warn', text: 'Error: Valores numéricos inválidos.' }
          ]
        };
      }
      const porEstudiante = Math.floor(c / e);
      const sobran = c % e;
      return {
        success: true,
        summary: `Cada uno recibe ${porEstudiante} caramelos y sobran ${sobran}.`,
        details: {
          'Total caramelos': c,
          'Total estudiantes': e,
          'Caramelos por estudiante': `${porEstudiante} caramelos`,
          'Caramelos sobrantes': `${sobran} caramelos`,
          'Comprobación matemática': `${e} × ${porEstudiante} + ${sobran} = ${e * porEstudiante + sobran}`
        },
        consoleLines: [
          { type: 'system', text: '$ ./reparto_justo' },
          { type: 'input', text: `Caramelos: ${c} | Estudiantes: ${e}` },
          { type: 'output', text: `>> Cada estudiante recibe: ${porEstudiante} caramelos` },
          { type: 'success', text: `>> Sobran: ${sobran} caramelos` }
        ]
      };
    }
  },
  {
    id: 'conversor-tiempo',
    level: 1,
    title: 'Conversor de tiempo',
    shortDesc: 'Ingresar total de segundos y expresarla en horas, minutos y segundos.',
    fullDesc: 'Transforma una magnitud acumulada de segundos en el formato estándar sexagesimal (HH:MM:SS) mediante conversiones sucesivas.',
    conceptTag: 'Conversión de Unidades y Módulos',
    iconName: 'Clock',
    difficulty: 'Básico',
    exampleText: '3675 segundos → 1 h, 1 min, 15 s',
    hintText: '1 hora = 3600 segundos. 1 minuto = 60 segundos. Descuenta primero las horas y luego los minutos del resto.',
    inputs: [
      {
        id: 'segundos',
        name: 'segundos',
        label: 'Segundos totales a convertir',
        type: 'number',
        defaultValue: 3675,
        min: 0,
        max: 10000000,
        placeholder: 'Ej: 3675'
      }
    ],
    cppFileName: 'conversor_tiempo.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int totalSegundos;
    cout << "--- CONVERSOR DE TIEMPO (EIS - UNL) ---" << endl;
    cout << "Ingrese la cantidad total de segundos: ";
    cin >> totalSegundos;

    if (totalSegundos < 0) {
        cout << "Error: Los segundos deben ser positivos." << endl;
        return 1;
    }

    // 1 hora = 3600 segundos
    int horas = totalSegundos / 3600;
    int restoSegundos = totalSegundos % 3600;

    // 1 minuto = 60 segundos
    int minutos = restoSegundos / 60;
    int segundos = restoSegundos % 60;

    cout << "\\n[TIEMPO EQUIVALENTE]" << endl;
    cout << horas << " h, " << minutos << " min, " << segundos << " s" << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Calcular horas enteras',
        formulaOrCode: 'int horas = totalSegundos / 3600;',
        description: 'Dividimos por 3600 (cantidad de segundos en 1 hora).'
      },
      {
        stepNumber: 2,
        title: 'Obtener los segundos restantes',
        formulaOrCode: 'int resto = totalSegundos % 3600;',
        description: 'El resto no alcanzó a formar una hora completa.'
      },
      {
        stepNumber: 3,
        title: 'Calcular minutos y segundos finales',
        formulaOrCode: 'int min = resto / 60; int seg = resto % 60;',
        description: 'Del resto, dividimos por 60 para los minutos y tomamos el módulo 60 para los segundos libres.'
      }
    ],
    solver: (inputs) => {
      const total = parseInt(inputs.segundos, 10);
      if (isNaN(total) || total < 0) {
        return {
          success: false,
          summary: 'Por favor ingresa un número positivo de segundos.',
          consoleLines: [{ type: 'warn', text: 'Error en segundos.' }]
        };
      }
      const h = Math.floor(total / 3600);
      const resto = total % 3600;
      const m = Math.floor(resto / 60);
      const s = resto % 60;

      return {
        success: true,
        summary: `${total} segundos equivalen a ${h} h, ${m} min, ${s} s`,
        details: {
          'Total segundos': total,
          'Horas (h)': h,
          'Minutos (min)': m,
          'Segundos (s)': s,
          'Formato digital': `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
        },
        consoleLines: [
          { type: 'system', text: '$ ./conversor_tiempo' },
          { type: 'input', text: `Segundos totales: ${total}` },
          { type: 'output', text: `Horas: ${h} (descuenta ${h * 3600} seg)` },
          { type: 'output', text: `Minutos: ${m} (descuenta ${m * 60} seg)` },
          { type: 'output', text: `Segundos restantes: ${s} seg` },
          { type: 'success', text: `>> Resultado: ${h} h, ${m} min, ${s} s` }
        ]
      };
    }
  },
  {
    id: 'numero-invertido',
    level: 1,
    title: 'Número invertido',
    shortDesc: 'Ingresar un número de tres cifras y mostrarlo al revés.',
    fullDesc: 'Extrae centenas, decenas y unidades de un número de 3 dígitos y reconstrúyelo invirtiendo sus posiciones algebraicamente.',
    conceptTag: 'Descomposición Posicional y Reconstrucción',
    iconName: 'RotateCcw',
    difficulty: 'Básico',
    exampleText: '286 → 682',
    hintText: 'Extrae: centenas = n / 100, decenas = (n / 10) % 10, unidades = n % 10. Luego invertido = unidades*100 + decenas*10 + centenas.',
    inputs: [
      {
        id: 'numero',
        name: 'numero',
        label: 'Número de tres cifras (100 - 999)',
        type: 'number',
        defaultValue: 286,
        min: 100,
        max: 999,
        placeholder: 'Ej: 286'
      }
    ],
    cppFileName: 'numero_invertido.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int num;
    cout << "--- NÚMERO INVERTIDO (EIS - UNL) ---" << endl;
    cout << "Ingrese un número de tres cifras (100-999): ";
    cin >> num;

    if (num < 100 || num > 999) {
        cout << "Error: Debe ser de tres cifras." << endl;
        return 1;
    }

    // Extracción de cifras
    int centenas = num / 100;          // 286 / 100 = 2
    int decenas = (num / 10) % 10;     // (286 / 10) = 28 -> 28 % 10 = 8
    int unidades = num % 10;           // 286 % 10 = 6

    // Reconstrucción invertida
    int invertido = (unidades * 100) + (decenas * 10) + centenas;

    cout << "\\n[NÚMERO INVERTIDO]" << endl;
    cout << "Centenas: " << centenas << ", Decenas: " << decenas << ", Unidades: " << unidades << endl;
    cout << "Número al revés: " << invertido << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Centenas',
        formulaOrCode: 'int centenas = num / 100;',
        description: '286 / 100 da 2.'
      },
      {
        stepNumber: 2,
        title: 'Decenas',
        formulaOrCode: 'int decenas = (num / 10) % 10;',
        description: '286 / 10 es 28; luego 28 % 10 nos deja el 8.'
      },
      {
        stepNumber: 3,
        title: 'Unidades',
        formulaOrCode: 'int unidades = num % 10;',
        description: '286 % 10 nos da directamente el 6.'
      },
      {
        stepNumber: 4,
        title: 'Ensamblaje invertido',
        formulaOrCode: 'int invertido = unidades*100 + decenas*10 + centenas;',
        description: '6 * 100 + 8 * 10 + 2 = 682.'
      }
    ],
    solver: (inputs) => {
      const n = parseInt(inputs.numero, 10);
      if (isNaN(n) || n < 100 || n > 999) {
        return {
          success: false,
          summary: 'Ingresa un número válido de 3 cifras (100 al 999).',
          consoleLines: [{ type: 'warn', text: 'Error: Rango inválido.' }]
        };
      }
      const centenas = Math.floor(n / 100);
      const decenas = Math.floor((n / 10) % 10);
      const unidades = n % 10;
      const invertido = unidades * 100 + decenas * 10 + centenas;

      return {
        success: true,
        summary: `El número ${n} invertido es ${invertido}`,
        details: {
          'Número original': n,
          'Cifra de centenas': centenas,
          'Cifra de decenas': decenas,
          'Cifra de unidades': unidades,
          'Reconstrucción': `${unidades}×100 + ${decenas}×10 + ${centenas}`,
          'Número resultante': invertido
        },
        consoleLines: [
          { type: 'system', text: '$ ./numero_invertido' },
          { type: 'input', text: `Número ingresado: ${n}` },
          { type: 'output', text: `Dígitos descompuestos: [${centenas}] [${decenas}] [${unidades}]` },
          { type: 'success', text: `>> Número invertido: ${invertido}` }
        ]
      };
    }
  },

  // ==========================================
  // NIVEL 2: DECISIONES LÓGICAS
  // ==========================================
  {
    id: 'par-impar-especial',
    level: 2,
    title: '¿Par, impar o especial?',
    shortDesc: 'Ingresar un número e indicar si es par/impar, múltiplo de 5, o si cumple ambas condiciones.',
    fullDesc: 'Evalúa múltiples condiciones lógicas y clasifica un número evaluando divisibilidad con operadores de conjunción (&&).',
    conceptTag: 'Condicionales if / else y Operador &&',
    iconName: 'ToggleLeft',
    difficulty: 'Intermedio',
    exampleText: '20 → Es par y múltiplo de 5 (¡Cumple ambas!). 15 → Es impar y múltiplo de 5.',
    hintText: 'Un número es par si `n % 2 == 0`. Es múltiplo de 5 si `n % 5 == 0`. Si se cumplen ambas (`&&`), es especial.',
    inputs: [
      {
        id: 'numero',
        name: 'numero',
        label: 'Número entero a evaluar',
        type: 'number',
        defaultValue: 20,
        placeholder: 'Ej: 20'
      }
    ],
    cppFileName: 'par_impar_especial.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "--- ¿PAR, IMPAR O ESPECIAL? (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero: ";
    cin >> n;

    bool esPar = (n % 2 == 0);
    bool esMultiplo5 = (n % 5 == 0);

    cout << "\\n[EVALUACIÓN LÓGICA]" << endl;

    if (esPar) {
        cout << "- El número " << n << " es PAR." << endl;
    } else {
        cout << "- El número " << n << " es IMPAR." << endl;
    }

    if (esMultiplo5) {
        cout << "- El número " << n << " es MÚLTIPLO DE 5." << endl;
    } else {
        cout << "- El número " << n << " NO es múltiplo de 5." << endl;
    }

    if (esPar && esMultiplo5) {
        cout << ">> ¡ESTADO ESPECIAL! Cumple ambas condiciones (termina en 0)." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Verificar paridad',
        formulaOrCode: 'bool esPar = (n % 2 == 0);',
        description: 'Si el residuo al dividir por 2 es cero, el número es par; si es 1, es impar.'
      },
      {
        stepNumber: 2,
        title: 'Verificar múltiplo de 5',
        formulaOrCode: 'bool esMultiplo5 = (n % 5 == 0);',
        description: 'Si el residuo al dividir por 5 es cero, es divisible por 5.'
      },
      {
        stepNumber: 3,
        title: 'Evaluar condición conjunta',
        formulaOrCode: 'if (esPar && esMultiplo5)',
        description: 'Con el operador AND (&&) comprobamos si se cumplen ambas propiedades simultáneamente (como 10, 20, 30...).'
      }
    ],
    solver: (inputs) => {
      const n = parseInt(inputs.numero, 10);
      if (isNaN(n)) return { success: false, summary: 'Número inválido.', consoleLines: [] };
      const esPar = n % 2 === 0;
      const esMult5 = n % 5 === 0;
      const ambas = esPar && esMult5;

      let msg = '';
      if (ambas) {
        msg = `El número ${n} es PAR y MÚLTIPLO DE 5 (¡Cumple ambas condiciones!).`;
      } else if (esPar) {
        msg = `El número ${n} es PAR (no es múltiplo de 5).`;
      } else if (esMult5) {
        msg = `El número ${n} es IMPAR y MÚLTIPLO DE 5.`;
      } else {
        msg = `El número ${n} es IMPAR (no es múltiplo de 5).`;
      }

      return {
        success: true,
        summary: msg,
        details: {
          'Número evaluado': n,
          '¿Es par?': esPar ? 'Sí (divisible por 2)' : 'No (es impar)',
          '¿Múltiplo de 5?': esMult5 ? 'Sí (n % 5 == 0)' : 'No',
          '¿Cumple ambas?': ambas ? '¡Sí, cumple ambas!' : 'No'
        },
        consoleLines: [
          { type: 'system', text: '$ ./par_impar_especial' },
          { type: 'input', text: `Número: ${n}` },
          { type: 'output', text: `Paridad: ${esPar ? 'PAR' : 'IMPAR'}` },
          { type: 'output', text: `Divisibilidad por 5: ${esMult5 ? 'SÍ' : 'NO'}` },
          { type: ambas ? 'success' : 'info', text: `>> Diagnóstico: ${msg}` }
        ]
      };
    }
  },
  {
    id: 'numero-del-medio',
    level: 2,
    title: 'El número del medio',
    shortDesc: 'Ingresar tres números diferentes y mostrar cuál queda en el medio (no es ni el mayor ni el menor).',
    fullDesc: 'Encuentra el valor intermedio (mediana) de tres números ingresados mediante comparaciones lógicas compuestas.',
    conceptTag: 'Comparaciones compuestas y Selección',
    iconName: 'AlignHorizontalCenter',
    difficulty: 'Intermedio',
    exampleText: 'Ingresar 14, 9, 27 → El número del medio es 14',
    hintText: 'El número A está en el medio si `(A > B && A < C) || (A < B && A > C)`. Lo mismo se aplica para B y C.',
    inputs: [
      { id: 'a', name: 'a', label: 'Primer número (A)', type: 'number', defaultValue: 14 },
      { id: 'b', name: 'b', label: 'Segundo número (B)', type: 'number', defaultValue: 9 },
      { id: 'c', name: 'c', label: 'Tercer número (C)', type: 'number', defaultValue: 27 }
    ],
    cppFileName: 'numero_medio.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cout << "--- EL NÚMERO DEL MEDIO (EIS - UNL) ---" << endl;
    cout << "Ingrese 3 números diferentes:\\n";
    cin >> a >> b >> c;

    int medio;
    if ((a > b && a < c) || (a < b && a > c)) {
        medio = a;
    } else if ((b > a && b < c) || (b < a && b > c)) {
        medio = b;
    } else {
        medio = c;
    }

    cout << "\\n[RESULTADO]" << endl;
    cout << "El número del medio es: " << medio << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Verificar si A es el medio',
        formulaOrCode: 'if ((a > b && a < c) || (a < b && a > c))',
        description: 'A está en el medio si es mayor que B y menor que C, o al revés.'
      },
      {
        stepNumber: 2,
        title: 'Verificar si B es el medio',
        formulaOrCode: 'else if ((b > a && b < c) || (b < a && b > c))',
        description: 'B está en el medio si se encuentra comprendido entre A y C.'
      },
      {
        stepNumber: 3,
        title: 'Caso por descarte',
        formulaOrCode: 'else { medio = c; }',
        description: 'Si ni A ni B son el medio, necesariamente el número del medio es C.'
      }
    ],
    solver: (inputs) => {
      const a = Number(inputs.a);
      const b = Number(inputs.b);
      const c = Number(inputs.c);
      const arr = [a, b, c].sort((x, y) => x - y);
      const min = arr[0];
      const medio = arr[1];
      const max = arr[2];

      return {
        success: true,
        summary: `Ordenados: ${min} < ${medio} < ${max}. El número del medio es ${medio}.`,
        details: {
          'Número menor': min,
          'Número del medio (mediana)': medio,
          'Número mayor': max,
          'Secuencia ordenada': `${min}, ${medio}, ${max}`
        },
        consoleLines: [
          { type: 'system', text: '$ ./numero_medio' },
          { type: 'input', text: `Valores: A=${a}, B=${b}, C=${c}` },
          { type: 'output', text: `Mínimo: ${min} | Máximo: ${max}` },
          { type: 'success', text: `>> El número del medio es: ${medio}` }
        ]
      };
    }
  },
  {
    id: 'triangulo-posible',
    level: 2,
    title: 'Triángulo posible',
    shortDesc: 'Ingresar las longitudes de tres lados y determinar si pueden formar un triángulo.',
    fullDesc: 'Aplica el teorema geométrico fundamental de la Desigualdad Triangular: la suma de las longitudes de cualesquiera dos lados debe ser estrictamente mayor que el tercer lado.',
    conceptTag: 'Desigualdad Triangular y Lógica Booleana',
    iconName: 'Triangle',
    difficulty: 'Intermedio',
    exampleText: 'Lados 3, 4, 5 → SÍ forman triángulo (3+4>5, 3+5>4, 4+5>3). Lados 1, 2, 8 → NO.',
    hintText: 'Condición en C++: `(a + b > c) && (a + c > b) && (b + c > a)`.',
    inputs: [
      { id: 'ladoA', name: 'ladoA', label: 'Longitud del lado A', type: 'number', defaultValue: 3, min: 1 },
      { id: 'ladoB', name: 'ladoB', label: 'Longitud del lado B', type: 'number', defaultValue: 4, min: 1 },
      { id: 'ladoC', name: 'ladoC', label: 'Longitud del lado C', type: 'number', defaultValue: 5, min: 1 }
    ],
    cppFileName: 'triangulo_posible.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    double a, b, c;
    cout << "--- TRIÁNGULO POSIBLE (EIS - UNL) ---" << endl;
    cout << "Ingrese las longitudes de los 3 lados: ";
    cin >> a >> b >> c;

    // Validación de longitudes positivas
    if (a <= 0 || b <= 0 || c <= 0) {
        cout << "Error: Todos los lados deben ser mayores que cero." << endl;
        return 1;
    }

    // Teorema de la desigualdad triangular
    if ((a + b > c) && (a + c > b) && (b + c > a)) {
        cout << "\\n[RESULTADO]: ¡SÍ pueden formar un triángulo!" << endl;
        cout << "Cumple la propiedad: cada lado es menor a la suma de los otros dos." << endl;
    } else {
        cout << "\\n[RESULTADO]: NO pueden formar un triángulo." << endl;
        cout << "Al menos uno de los lados es demasiado largo respecto a los otros." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Verificar lados positivos',
        formulaOrCode: 'if (a <= 0 || b <= 0 || c <= 0)',
        description: 'Las dimensiones geométricas físicas siempre deben ser mayores a cero.'
      },
      {
        stepNumber: 2,
        title: 'Evaluar desigualdad triangular',
        formulaOrCode: 'if (a + b > c && a + c > b && b + c > a)',
        description: 'Verificamos que cada lado sea estrictamente menor que la suma de los otros dos.'
      },
      {
        stepNumber: 3,
        title: 'Emitir veredicto',
        formulaOrCode: 'cout << "SÍ forman triángulo / NO forman triángulo";',
        description: 'Imprimimos si la figura geométrica puede cerrarse en el plano.'
      }
    ],
    solver: (inputs) => {
      const a = Number(inputs.ladoA);
      const b = Number(inputs.ladoB);
      const c = Number(inputs.ladoC);
      if (a <= 0 || b <= 0 || c <= 0) {
        return { success: false, summary: 'Los lados deben ser mayores a 0.', consoleLines: [] };
      }
      const esPosible = a + b > c && a + c > b && b + c > a;

      return {
        success: true,
        summary: esPosible
          ? `¡SÍ es un triángulo válido! Cumple que a+b>c (${a}+${b}>${c}), a+c>b (${a}+${c}>${b}) y b+c>a (${b}+${c}>${a}).`
          : `NO pueden formar un triángulo porque uno de los lados no cumple la desigualdad triangular.`,
        details: {
          'Lados ingresados': `A=${a}, B=${b}, C=${c}`,
          'Verificación A + B > C': `${a + b} > ${c} ? ${a + b > c ? '✓ Sí' : '✗ No'}`,
          'Verificación A + C > B': `${a + c} > ${b} ? ${a + c > b ? '✓ Sí' : '✗ No'}`,
          'Verificación B + C > A': `${b + c} > ${a} ? ${b + c > a ? '✓ Sí' : '✗ No'}`,
          '¿Triángulo posible?': esPosible ? 'SÍ' : 'NO'
        },
        visualData: { a, b, c, esPosible },
        consoleLines: [
          { type: 'system', text: '$ ./triangulo_posible' },
          { type: 'input', text: `Lados: A=${a}, B=${b}, C=${c}` },
          { type: esPosible ? 'success' : 'warn', text: esPosible ? '>> ¡SÍ forman un triángulo!' : '>> NO forman un triángulo.' }
        ]
      };
    }
  },
  {
    id: 'clasificador-triangulos',
    level: 2,
    title: 'Clasificador de triángulos',
    shortDesc: 'Si los lados forman un triángulo, indicar si es equilátero, isósceles o escaleno.',
    fullDesc: 'Combina la comprobación geométrica previa con una estructura condicional anidada para catalogar el tipo de triángulo según la igualdad de sus lados.',
    conceptTag: 'Estructuras Condicionales Anidadas',
    iconName: 'Sparkles',
    difficulty: 'Intermedio',
    exampleText: '5, 5, 5 → Equilátero | 5, 5, 8 → Isósceles | 3, 4, 5 → Escaleno',
    hintText: 'Equilátero: 3 lados iguales (`a == b && b == c`). Isósceles: 2 lados iguales (`a == b || a == c || b == c`). Escaleno: todos diferentes.',
    inputs: [
      { id: 'a', name: 'a', label: 'Lado A', type: 'number', defaultValue: 5, min: 1 },
      { id: 'b', name: 'b', label: 'Lado B', type: 'number', defaultValue: 5, min: 1 },
      { id: 'c', name: 'c', label: 'Lado C', type: 'number', defaultValue: 8, min: 1 }
    ],
    cppFileName: 'clasificador_triangulos.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    double a, b, c;
    cout << "--- CLASIFICADOR DE TRIÁNGULOS (EIS - UNL) ---" << endl;
    cout << "Ingrese las medidas de los 3 lados: ";
    cin >> a >> b >> c;

    // Primero verificamos si es un triángulo válido
    if (!(a + b > c && a + c > b && b + c > a)) {
        cout << "Error: Esos lados NO pueden formar un triángulo." << endl;
        return 0;
    }

    // Clasificación por igualdad de lados
    if (a == b && b == c) {
        cout << ">> Tipo de triángulo: EQUILÁTERO (3 lados iguales)" << endl;
    } else if (a == b || a == c || b == c) {
        cout << ">> Tipo de triángulo: ISÓSCELES (2 lados iguales)" << endl;
    } else {
        cout << ">> Tipo de triángulo: ESCALENO (todos los lados diferentes)" << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Comprobación de existencia',
        formulaOrCode: 'if (a + b > c && a + c > b && b + c > a)',
        description: 'Antes de clasificar, validamos que la figura geométrica realmente exista.'
      },
      {
        stepNumber: 2,
        title: 'Verificar Equilátero',
        formulaOrCode: 'if (a == b && b == c)',
        description: 'Por transitividad matemática, si a=b y b=c, los tres lados son exactamente iguales.'
      },
      {
        stepNumber: 3,
        title: 'Verificar Isósceles',
        formulaOrCode: 'else if (a == b || a == c || b == c)',
        description: 'Si al menos un par de lados coincide, el triángulo tiene dos lados idénticos.'
      },
      {
        stepNumber: 4,
        title: 'Verificar Escaleno',
        formulaOrCode: 'else // Escaleno',
        description: 'Si no es equilátero ni isósceles, sus tres lados tienen distintas medidas.'
      }
    ],
    solver: (inputs) => {
      const a = Number(inputs.a);
      const b = Number(inputs.b);
      const c = Number(inputs.c);
      const esValido = a + b > c && a + c > b && b + c > a;

      if (!esValido) {
        return {
          success: false,
          summary: 'Los lados ingresados no forman un triángulo válido.',
          consoleLines: [
            { type: 'system', text: '$ ./clasificador_triangulos' },
            { type: 'warn', text: 'Error: No cumple la desigualdad triangular.' }
          ]
        };
      }

      let tipo = '';
      let desc = '';
      if (a === b && b === c) {
        tipo = 'EQUILÁTERO';
        desc = 'Los 3 lados son exactamente iguales.';
      } else if (a === b || a === c || b === c) {
        tipo = 'ISÓSCELES';
        desc = 'Tiene 2 lados iguales y 1 diferente.';
      } else {
        tipo = 'ESCALENO';
        desc = 'Los 3 lados tienen longitudes distintas.';
      }

      return {
        success: true,
        summary: `Es un triángulo ${tipo}. ${desc}`,
        details: {
          'Lados': `${a}, ${b}, ${c}`,
          'Clasificación': tipo,
          'Propiedad': desc
        },
        visualData: { a, b, c, tipo },
        consoleLines: [
          { type: 'system', text: '$ ./clasificador_triangulos' },
          { type: 'input', text: `Lados: ${a}, ${b}, ${c}` },
          { type: 'success', text: `>> Clasificación: Triángulo ${tipo}` }
        ]
      };
    }
  },
  {
    id: 'anio-bisiesto',
    level: 2,
    title: 'Año bisiesto',
    shortDesc: 'Ingresar un año y determinar si es bisiesto según la regla del calendario gregoriano.',
    fullDesc: 'Determina si un año tiene 366 días evaluando la regla del calendario gregoriano: es bisiesto si es divisible por 400 O si es divisible por 4 y no por 100.',
    conceptTag: 'Lógica Booleana Compleja (&&, ||)',
    iconName: 'Calendar',
    difficulty: 'Intermedio',
    exampleText: '2024 → Bisiesto | 2000 → Bisiesto | 1900 → No bisiesto | 2023 → No bisiesto',
    hintText: 'Condición en C++: `(anio % 400 == 0) || (anio % 4 == 0 && anio % 100 != 0)`.',
    inputs: [
      { id: 'anio', name: 'anio', label: 'Año a consultar', type: 'number', defaultValue: 2024, min: 1, max: 9999 }
    ],
    cppFileName: 'anio_bisiesto.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int anio;
    cout << "--- AÑO BISIESTO (EIS - UNL) ---" << endl;
    cout << "Ingrese un año: ";
    cin >> anio;

    // Regla del calendario Gregoriano
    bool esBisiesto = (anio % 400 == 0) || (anio % 4 == 0 && anio % 100 != 0);

    cout << "\\n[RESULTADO]" << endl;
    if (esBisiesto) {
        cout << "El año " << anio << " ES BISIESTO (tiene 366 días, febrero tiene 29 días)." << endl;
    } else {
        cout << "El año " << anio << " NO es bisiesto (tiene 365 días)." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Verificar múltiplos de 400',
        formulaOrCode: 'anio % 400 == 0',
        description: 'Los años de fin de siglo divisibles por 400 (como el 2000 o 2400) siempre son bisiestos.'
      },
      {
        stepNumber: 2,
        title: 'Verificar múltiplos de 4 sin ser fin de siglo',
        formulaOrCode: 'anio % 4 == 0 && anio % 100 != 0',
        description: 'Divisible por 4 pero excluyendo los fines de siglo como 1900 o 2100.'
      },
      {
        stepNumber: 3,
        title: 'Combinar con OR (||)',
        formulaOrCode: 'esBisiesto = regla1 || regla2;',
        description: 'Si se cumple cualquiera de los dos casos, el año tiene 366 días.'
      }
    ],
    solver: (inputs) => {
      const anio = parseInt(inputs.anio, 10);
      if (isNaN(anio) || anio < 1) return { success: false, summary: 'Año inválido.', consoleLines: [] };
      const esBisiesto = anio % 400 === 0 || (anio % 4 === 0 && anio % 100 !== 0);

      return {
        success: true,
        summary: esBisiesto
          ? `El año ${anio} ES BISIESTO (febrero tiene 29 días).`
          : `El año ${anio} NO es bisiesto (febrero tiene 28 días).`,
        details: {
          'Año': anio,
          'Divisible por 400': anio % 400 === 0 ? 'Sí' : 'No',
          'Divisible por 4': anio % 4 === 0 ? 'Sí' : 'No',
          'Divisible por 100': anio % 100 === 0 ? 'Sí' : 'No',
          'Veredicto': esBisiesto ? 'ES BISIESTO' : 'NO ES BISIESTO'
        },
        consoleLines: [
          { type: 'system', text: '$ ./anio_bisiesto' },
          { type: 'input', text: `Año: ${anio}` },
          { type: esBisiesto ? 'success' : 'info', text: esBisiesto ? `>> ${anio} ES BISIESTO` : `>> ${anio} NO es bisiesto` }
        ]
      };
    }
  },
  {
    id: 'ascensor-inteligente',
    level: 2,
    title: 'Ascensor inteligente',
    shortDesc: 'Ingresar piso actual y piso de destino. Informar si debe subir, bajar o permanecer, y cuántos pisos recorrerá.',
    fullDesc: 'Modela la lógica de control del motor de un elevador calculando dirección de desplazamiento y distancia absoluta en pisos.',
    conceptTag: 'Estructuras Condicionales y Diferencia Absoluta',
    iconName: 'ChevronsUpDown',
    difficulty: 'Intermedio',
    exampleText: 'Actual: 2, Destino: 7 → Debe SUBIR 5 pisos | Actual: 4, Destino: 1 → Debe BAJAR 3 pisos',
    hintText: 'Compara `destino > actual` (SUBIR), `destino < actual` (BAJAR) o `destino == actual` (PERMANECER). Cantidad de pisos: `abs(destino - actual)`.',
    inputs: [
      { id: 'pisoActual', name: 'pisoActual', label: 'Piso actual (-2 a 20)', type: 'number', defaultValue: 2, min: -2, max: 20 },
      { id: 'pisoDestino', name: 'pisoDestino', label: 'Piso de destino (-2 a 20)', type: 'number', defaultValue: 7, min: -2, max: 20 }
    ],
    cppFileName: 'ascensor_inteligente.cpp',
    cppCode: `#include <iostream>
#include <cmath> // Para la función abs()
using namespace std;

int main() {
    int actual, destino;
    cout << "--- ASCENSOR INTELIGENTE (EIS - UNL) ---" << endl;
    cout << "Ingrese el piso actual: ";
    cin >> actual;
    cout << "Ingrese el piso de destino: ";
    cin >> destino;

    int distancia = abs(destino - actual);

    cout << "\\n[ORDEN AL MOTOR]" << endl;
    if (destino > actual) {
        cout << ">> Acción: SUBIR" << endl;
        cout << ">> Pisos a recorrer: " << distancia << " pisos." << endl;
    } else if (destino < actual) {
        cout << ">> Acción: BAJAR" << endl;
        cout << ">> Pisos a recorrer: " << distancia << " pisos." << endl;
    } else {
        cout << ">> Acción: PERMANECER EN EL LUGAR (Ya se encuentra en el piso " << actual << ")." << endl;
        cout << ">> Pisos a recorrer: 0 pisos." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Calcular distancia absoluta',
        formulaOrCode: 'int distancia = abs(destino - actual);',
        description: 'La función abs() elimina el signo negativo para obtener la cantidad de pisos netos.'
      },
      {
        stepNumber: 2,
        title: 'Determinar sentido de movimiento',
        formulaOrCode: 'if (destino > actual) ... else if (destino < actual) ...',
        description: 'Comparamos ambos pisos para ordenar al motor subir o bajar.'
      },
      {
        stepNumber: 3,
        title: 'Caso de permanencia',
        formulaOrCode: 'else // destino == actual',
        description: 'Si el ascensor ya se encuentra en el piso solicitado, no activa movimiento.'
      }
    ],
    solver: (inputs) => {
      const act = parseInt(inputs.pisoActual, 10);
      const dest = parseInt(inputs.pisoDestino, 10);
      if (isNaN(act) || isNaN(dest)) return { success: false, summary: 'Pisos inválidos.', consoleLines: [] };
      const distancia = Math.abs(dest - act);

      let accion = '';
      if (dest > act) accion = 'SUBIR';
      else if (dest < act) accion = 'BAJAR';
      else accion = 'PERMANECER';

      return {
        success: true,
        summary: accion === 'PERMANECER'
          ? `El ascensor ya está en el piso ${act}. Acción: PERMANECER (0 pisos).`
          : `El ascensor debe ${accion} ${distancia} piso(s) (del piso ${act} al ${dest}).`,
        details: {
          'Piso actual': act,
          'Piso destino': dest,
          'Acción requerida': accion,
          'Pisos a recorrer': `${distancia} piso(s)`
        },
        visualData: { act, dest, accion, distancia },
        consoleLines: [
          { type: 'system', text: '$ ./ascensor_inteligente' },
          { type: 'input', text: `Actual: ${act} | Destino: ${dest}` },
          { type: 'output', text: `Distancia: ${distancia} pisos` },
          { type: 'success', text: `>> Orden de control: ${accion}` }
        ]
      };
    }
  },

  // ==========================================
  // NIVEL 3: LÓGICA CON REPETICIONES
  // ==========================================
  {
    id: 'suma-cifras',
    level: 3,
    title: 'Suma de cifras',
    shortDesc: 'Ingresar un número entero positivo de cualquier cantidad de cifras y calcular la suma de sus dígitos.',
    fullDesc: 'Utiliza un bucle while para extraer repetidamente el último dígito mediante módulo 10 y achicar el número con división entera entre 10 hasta que quede en cero.',
    conceptTag: 'Bucle while y Acumulador',
    iconName: 'Sigma',
    difficulty: 'Avanzado',
    exampleText: '5832 → 5 + 8 + 3 + 2 = 18',
    hintText: 'Mientras `n > 0`: sumas `n % 10` al acumulador y luego actualizas `n = n / 10`.',
    inputs: [
      { id: 'numero', name: 'numero', label: 'Número entero positivo', type: 'number', defaultValue: 5832, min: 0 }
    ],
    cppFileName: 'suma_cifras.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cout << "--- SUMA DE CIFRAS (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero positivo: ";
    cin >> n;

    if (n < 0) {
        cout << "Error: Ingrese un número positivo." << endl;
        return 1;
    }

    long long original = n;
    int suma = 0;

    // Bucle para extraer cada dígito
    while (n > 0) {
        int ultimoDigito = n % 10; // Extrae el último dígito
        suma += ultimoDigito;      // Lo acumula
        n /= 10;                   // Elimina el último dígito
    }

    cout << "\\n[RESULTADO]" << endl;
    cout << "La suma de los dígitos de " << original << " es: " << suma << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Inicializar acumulador',
        formulaOrCode: 'int suma = 0;',
        description: 'Variable para ir acumulando la suma de cada dígito extraído.'
      },
      {
        stepNumber: 2,
        title: 'Extraer y sumar dígito en bucle',
        formulaOrCode: 'suma += (n % 10);',
        description: 'En cada iteración tomamos el dígito menos significativo.'
      },
      {
        stepNumber: 3,
        title: 'Reducir el número',
        formulaOrCode: 'n /= 10;',
        description: 'La división entera elimina el dígito que acabamos de sumar (5832 -> 583 -> 58 -> 5 -> 0).'
      }
    ],
    solver: (inputs) => {
      const numStr = String(inputs.numero).trim();
      const n = Math.abs(parseInt(numStr, 10));
      if (isNaN(n)) return { success: false, summary: 'Número inválido.', consoleLines: [] };

      let temp = n;
      let suma = 0;
      const digits: number[] = [];
      if (temp === 0) digits.push(0);
      while (temp > 0) {
        const d = temp % 10;
        digits.unshift(d);
        suma += d;
        temp = Math.floor(temp / 10);
      }

      return {
        success: true,
        summary: `La suma de las cifras de ${n} (${digits.join(' + ')}) es ${suma}.`,
        details: {
          'Número evaluado': n,
          'Dígitos': digits.join(', '),
          'Cantidad de cifras': digits.length,
          'Operación': digits.join(' + '),
          'Suma total': suma
        },
        consoleLines: [
          { type: 'system', text: '$ ./suma_cifras' },
          { type: 'input', text: `Número: ${n}` },
          { type: 'output', text: `Desglose: ${digits.join(' + ')}` },
          { type: 'success', text: `>> Suma total: ${suma}` }
        ]
      };
    }
  },
  {
    id: 'numero-capicua',
    level: 3,
    title: 'Número capicúa',
    shortDesc: 'Ingresar un número y determinar si se lee igual de izquierda a derecha que de derecha a izquierda.',
    fullDesc: 'Construye el número completamente invertido cifra a cifra mediante un bucle iterativo y compáralo con el número original.',
    conceptTag: 'Inversión Numérica y Comparación',
    iconName: 'Mirror',
    difficulty: 'Avanzado',
    exampleText: '1221 → Es capicúa | 5832 → No es capicúa',
    hintText: 'Invierte el número con `invertido = invertido * 10 + (n % 10)`. Si `original == invertido`, es capicúa.',
    inputs: [
      { id: 'numero', name: 'numero', label: 'Número a consultar', type: 'number', defaultValue: 1221, min: 0 }
    ],
    cppFileName: 'numero_capicua.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cout << "--- NÚMERO CAPICÚA (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero positivo: ";
    cin >> n;

    if (n < 0) {
        cout << "Error: Debe ser un número positivo." << endl;
        return 1;
    }

    long long original = n;
    long long invertido = 0;

    // Bucle para invertir el número
    while (n > 0) {
        int digito = n % 10;
        invertido = (invertido * 10) + digito;
        n /= 10;
    }

    cout << "\\n[VEREDICTO]" << endl;
    cout << "Número original:  " << original << endl;
    cout << "Número invertido: " << invertido << endl;

    if (original == invertido) {
        cout << ">> ¡ES CAPICÚA! Se lee exactamente igual en ambos sentidos." << endl;
    } else {
        cout << ">> NO es capicúa." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Preservar el número original',
        formulaOrCode: 'long long original = n;',
        description: 'Guardamos una copia porque la variable n se irá reduciendo hasta cero durante el bucle.'
      },
      {
        stepNumber: 2,
        title: 'Construir el número invertido',
        formulaOrCode: 'invertido = (invertido * 10) + (n % 10);',
        description: 'Multiplicamos el acumulado por 10 (desplazando a la izquierda) y sumamos el nuevo dígito.'
      },
      {
        stepNumber: 3,
        title: 'Comparación final',
        formulaOrCode: 'if (original == invertido)',
        description: 'Si ambos valores son idénticos, el número es simétrico (capicúa o palíndromo).'
      }
    ],
    solver: (inputs) => {
      const n = Math.abs(parseInt(inputs.numero, 10));
      if (isNaN(n)) return { success: false, summary: 'Número inválido.', consoleLines: [] };

      let temp = n;
      let invertido = 0;
      while (temp > 0) {
        const d = temp % 10;
        invertido = invertido * 10 + d;
        temp = Math.floor(temp / 10);
      }
      const esCapicua = n === invertido;

      return {
        success: true,
        summary: esCapicua
          ? `¡El número ${n} ES CAPICÚA! (Al revés también es ${invertido}).`
          : `El número ${n} NO es capicúa (Al revés es ${invertido}).`,
        details: {
          'Número original': n,
          'Número invertido': invertido,
          '¿Es capicúa?': esCapicua ? 'SÍ' : 'NO'
        },
        consoleLines: [
          { type: 'system', text: '$ ./numero_capicua' },
          { type: 'input', text: `Número: ${n}` },
          { type: 'output', text: `Invertido: ${invertido}` },
          { type: esCapicua ? 'success' : 'info', text: esCapicua ? '>> ¡ES CAPICÚA!' : '>> NO es capicúa.' }
        ]
      };
    }
  },
  {
    id: 'contador-divisores',
    level: 3,
    title: 'Contador de divisores',
    shortDesc: 'Ingresar un número y mostrar cuántos divisores tiene y cuáles son.',
    fullDesc: 'Recorre con un bucle for desde 1 hasta el número ingresado verificando divisibilidad exacta (n % i == 0).',
    conceptTag: 'Bucle for y Conteo de Divisores',
    iconName: 'ListOrdered',
    difficulty: 'Avanzado',
    exampleText: '12 → tiene 6 divisores: 1, 2, 3, 4, 6 y 12',
    hintText: 'Itera con un bucle `for(int i = 1; i <= n; i++)`. Si `n % i == 0`, incrementas un contador e imprimes `i`.',
    inputs: [
      { id: 'numero', name: 'numero', label: 'Número entero positivo', type: 'number', defaultValue: 12, min: 1, max: 100000 }
    ],
    cppFileName: 'contador_divisores.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "--- CONTADOR DE DIVISORES (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero positivo: ";
    cin >> n;

    if (n <= 0) {
        cout << "Error: Debe ser mayor que cero." << endl;
        return 1;
    }

    int cantidadDivisores = 0;
    cout << "\\nDivisores encontrados: ";

    for (int i = 1; i <= n; i++) {
        if (n % i == 0) { // Si el residuo es 0, i es divisor
            cout << i << " ";
            cantidadDivisores++;
        }
    }

    cout << "\\n\\n[RESULTADO]" << endl;
    cout << "El número " << n << " tiene " << cantidadDivisores << " divisores en total." << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Inicializar contador',
        formulaOrCode: 'int cantidadDivisores = 0;',
        description: 'Comenzamos en cero para contar cuántos divisores exactos encontramos.'
      },
      {
        stepNumber: 2,
        title: 'Recorrer con bucle for',
        formulaOrCode: 'for (int i = 1; i <= n; i++)',
        description: 'Probamos cada candidato a divisor desde 1 hasta n.'
      },
      {
        stepNumber: 3,
        title: 'Comprobar divisibilidad',
        formulaOrCode: 'if (n % i == 0) { cantidadDivisores++; }',
        description: 'Si n dividido por i no deja resto, i es un divisor legítimo.'
      }
    ],
    solver: (inputs) => {
      const n = parseInt(inputs.numero, 10);
      if (isNaN(n) || n <= 0) return { success: false, summary: 'Número inválido.', consoleLines: [] };
      const divisores: number[] = [];
      for (let i = 1; i <= n; i++) {
        if (n % i === 0) divisores.push(i);
      }

      return {
        success: true,
        summary: `El número ${n} tiene ${divisores.length} divisores: ${divisores.join(', ')}.`,
        details: {
          'Número evaluado': n,
          'Cantidad total de divisores': divisores.length,
          'Lista de divisores': divisores.join(', '),
          'Divisores propios (excluyendo n)': divisores.filter(d => d !== n).join(', ') || 'Ninguno'
        },
        consoleLines: [
          { type: 'system', text: '$ ./contador_divisores' },
          { type: 'input', text: `Número: ${n}` },
          { type: 'output', text: `Divisores: ${divisores.join(', ')}` },
          { type: 'success', text: `>> Total: ${divisores.length} divisores` }
        ]
      };
    }
  },
  {
    id: 'es-primo',
    level: 3,
    title: '¿Es primo?',
    shortDesc: 'Determinar si un número es primo. Además, mostrar el primer divisor encontrado si no lo es.',
    fullDesc: 'Un número primo solo tiene dos divisores positivos: 1 y sí mismo. Si encontramos cualquier divisor intermedio, el número es compuesto.',
    conceptTag: 'Algoritmo de Primalidad y Ruptura temprana (break)',
    iconName: 'ShieldAlert',
    difficulty: 'Avanzado',
    exampleText: '29 → Es primo | 35 → No es primo, primer divisor encontrado: 5',
    hintText: 'Recorre desde `i = 2` hasta `sqrt(n)`. Si `n % i == 0`, no es primo, guardas el divisor `i` y sales con `break`.',
    inputs: [
      { id: 'numero', name: 'numero', label: 'Número entero mayor o igual a 2', type: 'number', defaultValue: 29, min: 2 }
    ],
    cppFileName: 'es_primo.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "--- TEST DE PRIMALIDAD (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero (>= 2): ";
    cin >> n;

    if (n < 2) {
        cout << "Por definición, los números menores a 2 no son primos." << endl;
        return 0;
    }

    bool esPrimo = true;
    int primerDivisor = -1;

    // Buscamos si existe algún divisor entre 2 y n-1
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            esPrimo = false;
            primerDivisor = i;
            break; // Optimización: encontramos uno, no hace falta seguir
        }
    }

    cout << "\\n[RESULTADO]" << endl;
    if (esPrimo) {
        cout << ">> ¡El número " << n << " ES PRIMO! Solo es divisible por 1 y por sí mismo." << endl;
    } else {
        cout << ">> El número " << n << " NO es primo (es compuesto)." << endl;
        cout << ">> Primer divisor encontrado mayor a 1: " << primerDivisor << " (ya que " << primerDivisor << " x " << (n / primerDivisor) << " = " << n << ")." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Bandera booleana',
        formulaOrCode: 'bool esPrimo = true;',
        description: 'Asumimos que el número es primo hasta que encontremos una prueba en contrario.'
      },
      {
        stepNumber: 2,
        title: 'Búsqueda optimizada hasta la raíz cuadrada',
        formulaOrCode: 'for (int i = 2; i * i <= n; i++)',
        description: 'Si un número tiene divisores, al menos uno debe ser menor o igual a su raíz cuadrada.'
      },
      {
        stepNumber: 3,
        title: 'Ruptura con break',
        formulaOrCode: 'primerDivisor = i; break;',
        description: 'Apenas detectamos el primer divisor, cortamos el bucle inmediatamente para ahorrar tiempo de cómputo.'
      }
    ],
    solver: (inputs) => {
      const n = parseInt(inputs.numero, 10);
      if (isNaN(n) || n < 2) {
        return { success: false, summary: 'Ingresa un número entero mayor o igual a 2.', consoleLines: [] };
      }
      let esPrimo = true;
      let primerDivisor = -1;

      for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
          esPrimo = false;
          primerDivisor = i;
          break;
        }
      }

      return {
        success: true,
        summary: esPrimo
          ? `¡El número ${n} ES PRIMO!`
          : `El número ${n} NO es primo. Primer divisor encontrado: ${primerDivisor} (${primerDivisor} × ${n / primerDivisor} = ${n}).`,
        details: {
          'Número': n,
          '¿Es primo?': esPrimo ? 'SÍ (Primo)' : 'NO (Compuesto)',
          'Primer divisor (> 1)': esPrimo ? 'Ninguno (solo 1 y él mismo)' : primerDivisor,
          'Factorización inicial': esPrimo ? `${n} = ${n}` : `${n} = ${primerDivisor} × ${n / primerDivisor}`
        },
        consoleLines: [
          { type: 'system', text: '$ ./es_primo' },
          { type: 'input', text: `Número: ${n}` },
          { type: esPrimo ? 'success' : 'warn', text: esPrimo ? `>> ¡${n} ES PRIMO!` : `>> NO es primo. Divisible por ${primerDivisor}.` }
        ]
      };
    }
  },
  {
    id: 'adivinar-pistas',
    level: 3,
    title: 'Adivinar con pistas',
    shortDesc: 'El programa guarda un número secreto. El usuario intenta descubrirlo con pistas "Demasiado alto" o "Demasiado bajo". Al finalizar, muestra la cantidad de intentos.',
    fullDesc: 'Minijuego interactivo clásico de programación que ejercita bucles interactivos, condicionales y contadores de intentos.',
    conceptTag: 'Bucle interactivo y Búsqueda Binaria Intuitiva',
    iconName: 'HelpCircle',
    difficulty: 'Avanzado',
    exampleText: 'Secreto: 42. Intento 50 → "Demasiado alto". Intento 30 → "Demasiado bajo". Intento 42 → "¡Correcto!" en 3 intentos.',
    hintText: 'Usa un bucle `do-while` o `while` incrementando `intentos++` en cada jugada hasta acertar.',
    inputs: [
      { id: 'intentoUsuario', name: 'intentoUsuario', label: 'Tu intento (1 al 100)', type: 'number', defaultValue: 50, min: 1, max: 100 }
    ],
    cppFileName: 'adivinar_numero.cpp',
    cppCode: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(0)); // Semilla para número aleatorio
    int secreto = (rand() % 100) + 1; // Número aleatorio entre 1 y 100
    int intento;
    int contadorIntentos = 0;

    cout << "========================================" << endl;
    cout << "  ¡JUEGO: ADIVINA EL NÚMERO SECRETO!   " << endl;
    cout << "     Especialidad Programación EIS      " << endl;
    cout << "========================================" << endl;
    cout << "He pensado un número entre 1 y 100. ¡Adivínalo!\\n" << endl;

    do {
        cout << "Ingresa tu intento: ";
        cin >> intento;
        contadorIntentos++;

        if (intento > secreto) {
            cout << ">> Demasiado alto. ¡Prueba con uno menor!\\n" << endl;
        } else if (intento < secreto) {
            cout << ">> Demasiado bajo. ¡Prueba con uno mayor!\\n" << endl;
        } else {
            cout << ">> ¡¡CORRECTO!! Adivinaste el número " << secreto << endl;
            cout << ">> Cantidad total de intentos: " << contadorIntentos << endl;
        }
    } while (intento != secreto);

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Generar número secreto',
        formulaOrCode: 'int secreto = (rand() % 100) + 1;',
        description: 'La computadora elige un valor oculto entre 1 y 100.'
      },
      {
        stepNumber: 2,
        title: 'Bucle interactivo do-while',
        formulaOrCode: 'do { ... } while (intento != secreto);',
        description: 'Repetimos la solicitud de datos hasta que el jugador acierte.'
      },
      {
        stepNumber: 3,
        title: 'Comparar y dar pista',
        formulaOrCode: 'if (intento > secreto) cout << "Demasiado alto";',
        description: 'Guiamos al usuario para reducir el rango de búsqueda eficientemente.'
      }
    ],
    solver: (inputs) => {
      // Dummy solver fallback if executed in batch mode
      const intento = parseInt(inputs.intentoUsuario, 10);
      return {
        success: true,
        summary: `Modo interactivo activo: Ingresa tus intentos en el juego interactivo abajo.`,
        consoleLines: [
          { type: 'system', text: '$ ./adivinar_numero' },
          { type: 'info', text: 'Juego activo en el panel interactivo.' }
        ]
      };
    }
  },

  // ==========================================
  // NIVEL 4: DESAFÍOS TIPO ACERTIJO
  // ==========================================
  {
    id: 'contrasena-numerica',
    level: 4,
    title: 'La contraseña numérica',
    shortDesc: 'Una contraseña de tres cifras: 1ra es par, 2da el doble de la 1ra, 3ra la suma de las dos primeras, ninguna supera 9. Mostrar todas las contraseñas posibles.',
    fullDesc: 'Resuelve un acertijo criptográfico mediante análisis deductivo y fuerza bruta algorítmica explorando el espacio de soluciones.',
    conceptTag: 'Búsqueda exhaustiva y Restricciones lógicas',
    iconName: 'KeyRound',
    difficulty: 'Desafío / Acertijo',
    exampleText: 'Si c1=2 → c2=4 → c3=6 ⇒ Contraseña: 246',
    hintText: 'Cifra1 par: {0, 2, 4, 6, 8}. Cifra2 = 2*C1. Cifra3 = C1 + C2 = 3*C1. Como C3 <= 9, 3*C1 <= 9 ⇒ C1 solo puede ser 0 o 2.',
    inputs: [
      {
        id: 'permitirCero',
        name: 'permitirCero',
        label: '¿Considerar 0 como primer dígito par?',
        type: 'select',
        defaultValue: 'no',
        options: [
          { label: 'Solo dígitos > 0 (Contraseña real de 3 cifras: 246)', value: 'no' },
          { label: 'Incluir el 0 (Soluciones: 000 y 246)', value: 'si' }
        ]
      }
    ],
    cppFileName: 'contrasena_numerica.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    cout << "--- LA CONTRASEÑA NUMÉRICA (EIS - UNL) ---" << endl;
    cout << "Buscando todas las contraseñas de 3 cifras [C1][C2][C3] que cumplen:\\n";
    cout << "1. C1 es par\\n";
    cout << "2. C2 es el doble de C1 (C2 = 2 * C1)\\n";
    cout << "3. C3 es la suma de C1 y C2 (C3 = C1 + C2)\\n";
    cout << "4. Ninguna cifra supera 9 (C1, C2, C3 <= 9)\\n" << endl;

    int soluciones = 0;

    for (int c1 = 0; c1 <= 9; c1++) {
        if (c1 % 2 != 0) continue; // C1 debe ser par

        int c2 = 2 * c1;
        if (c2 > 9) continue;      // C2 no puede superar 9

        int c3 = c1 + c2;
        if (c3 > 9) continue;      // C3 no puede superar 9

        soluciones++;
        cout << ">> Solución #" << soluciones << ": " << c1 << c2 << c3 
             << " (C1=" << c1 << ", C2=" << c2 << ", C3=" << c3 << ")" << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Deducción matemática',
        formulaOrCode: 'C3 = C1 + C2 = C1 + 2*C1 = 3*C1 <= 9',
        description: 'Dado que C3 no puede superar 9, 3*C1 <= 9 implica que C1 <= 3. Como C1 debe ser par, solo puede ser 0 o 2.'
      },
      {
        stepNumber: 2,
        title: 'Evaluar C1 = 2',
        formulaOrCode: 'C1=2 -> C2=4 -> C3=6',
        description: 'Todas las cifras son <= 9. Contraseña válida: 246.'
      },
      {
        stepNumber: 3,
        title: 'Evaluar C1 = 4 (Falla)',
        formulaOrCode: 'C1=4 -> C2=8 -> C3=12 (> 9)',
        description: 'La tercera cifra supera 9, por lo tanto se descarta.'
      }
    ],
    solver: (inputs) => {
      const incluirCero = inputs.permitirCero === 'si';
      const soluciones = [
        ...(incluirCero ? [{ c1: 0, c2: 0, c3: 0, pass: '000', explicacion: '0 es par, doble es 0, suma es 0' }] : []),
        { c1: 2, c2: 4, c3: 6, pass: '246', explicacion: '2 es par, 2×2=4, 2+4=6 (todas ≤ 9)' }
      ];

      return {
        success: true,
        summary: `Contraseña(s) encontrada(s): ${soluciones.map(s => s.pass).join(', ')}`,
        details: {
          'Solución principal': '246',
          'Análisis C1=2': 'C1 = 2 (par) → C2 = 4 (doble) → C3 = 6 (suma 2+4). Todas ≤ 9.',
          'Análisis C1=4': 'C1 = 4 → C2 = 8 → C3 = 12 (Inválida: supera 9)',
          'Solución con cero (opcional)': '000 (si se permite 0 como cifra inicial)'
        },
        visualData: { soluciones },
        consoleLines: [
          { type: 'system', text: '$ ./contrasena_numerica' },
          { type: 'info', text: 'Analizando espacio de búsqueda de 3 dígitos...' },
          ...soluciones.map((s, idx) => ({
            type: 'success' as const,
            text: `>> Solución #${idx + 1}: ${s.pass} (C1=${s.c1}, C2=${s.c2}, C3=${s.c3})`
          }))
        ]
      };
    }
  },
  {
    id: 'patas-granja',
    level: 4,
    title: 'Patas en la granja',
    shortDesc: 'En una granja hay gallinas (2 patas) y conejos (4 patas). Conociendo total de animales y patas, calcular cuántos hay de cada uno.',
    fullDesc: 'Resuelve un sistema de dos ecuaciones lineales con dos incógnitas utilizando álgebra en código C++ con verificación de soluciones enteras y físicamente posibles.',
    conceptTag: 'Sistema de Ecuaciones Lineales',
    iconName: 'Cat',
    difficulty: 'Desafío / Acertijo',
    exampleText: 'Animales: 12, Patas: 32 → 8 gallinas y 4 conejos',
    hintText: 'Sistema: G + C = A y 2G + 4C = P. Despejando: Conejos = (P - 2A) / 2 y Gallinas = A - Conejos.',
    inputs: [
      { id: 'animales', name: 'animales', label: 'Cantidad total de animales', type: 'number', defaultValue: 12, min: 1 },
      { id: 'patas', name: 'patas', label: 'Cantidad total de patas', type: 'number', defaultValue: 32, min: 2 }
    ],
    cppFileName: 'patas_granja.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int A, P; // A = total animales, P = total patas
    cout << "--- PATAS EN LA GRANJA (EIS - UNL) ---" << endl;
    cout << "Ingrese la cantidad total de animales: ";
    cin >> A;
    cout << "Ingrese la cantidad total de patas: ";
    cin >> P;

    // Sistema de ecuaciones:
    // 1) G + C = A           => G = A - C
    // 2) 2*G + 4*C = P       => 2*(A - C) + 4*C = P
    //                        => 2*A + 2*C = P
    //                        => 2*C = P - 2*A
    //                        => C = (P - 2*A) / 2

    int numeradorConejos = P - (2 * A);

    // Verificamos si la solución es físicamente posible
    if (numeradorConejos % 2 != 0 || P < 2 * A || P > 4 * A) {
        cout << "\\n[ERROR]: La combinación de " << A << " animales y " << P 
             << " patas es imposible en el mundo real." << endl;
        return 1;
    }

    int conejos = numeradorConejos / 2;
    int gallinas = A - conejos;

    cout << "\\n[RESULTADO]" << endl;
    cout << ">> Gallinas (2 patas c/u): " << gallinas << endl;
    cout << ">> Conejos  (4 patas c/u): " << conejos << endl;
    cout << ">> Verificación patas: " << gallinas << "*2 + " << conejos << "*4 = " 
         << (gallinas * 2 + conejos * 4) << " patas." << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Plantear el sistema de ecuaciones',
        formulaOrCode: 'G + C = A  y  2*G + 4*C = P',
        description: 'G representa gallinas (2 patas) y C conejos (4 patas).'
      },
      {
        stepNumber: 2,
        title: 'Despejar conejos',
        formulaOrCode: 'int conejos = (P - 2*A) / 2;',
        description: 'Si todos los animales fueran gallinas habría 2*A patas. Las patas extras pertenecen a conejos (+2 c/u).'
      },
      {
        stepNumber: 3,
        title: 'Calcular gallinas y validar',
        formulaOrCode: 'int gallinas = A - conejos;',
        description: 'Comprobamos que las cantidades sean enteras no negativas y sumen exactamente el total de patas.'
      }
    ],
    solver: (inputs) => {
      const A = parseInt(inputs.animales, 10);
      const P = parseInt(inputs.patas, 10);
      if (isNaN(A) || isNaN(P) || A <= 0 || P <= 0) {
        return { success: false, summary: 'Valores inválidos.', consoleLines: [] };
      }

      const numC = P - 2 * A;
      const esPosible = numC >= 0 && numC % 2 === 0 && P <= 4 * A;

      if (!esPosible) {
        return {
          success: false,
          summary: `Imposible: Con ${A} animales, las patas deben ser pares y estar entre ${2 * A} (todas gallinas) y ${4 * A} (todos conejos).`,
          consoleLines: [
            { type: 'system', text: '$ ./patas_granja' },
            { type: 'warn', text: `Error: ${A} animales no pueden tener ${P} patas.` }
          ]
        };
      }

      const conejos = numC / 2;
      const gallinas = A - conejos;

      return {
        success: true,
        summary: `Hay ${gallinas} gallinas y ${conejos} conejos.`,
        details: {
          'Total de animales': A,
          'Total de patas': P,
          'Gallinas (2 patas)': `${gallinas} (${gallinas * 2} patas)`,
          'Conejos (4 patas)': `${conejos} (${conejos * 4} patas)`,
          'Comprobación total': `${gallinas * 2} + ${conejos * 4} = ${gallinas * 2 + conejos * 4} patas`
        },
        visualData: { gallinas, conejos, A, P },
        consoleLines: [
          { type: 'system', text: '$ ./patas_granja' },
          { type: 'input', text: `Animales: ${A}, Patas: ${P}` },
          { type: 'output', text: `Gallinas: ${gallinas} (2 patas c/u)` },
          { type: 'output', text: `Conejos: ${conejos} (4 patas c/u)` },
          { type: 'success', text: `>> Total verificado: ${gallinas} gallinas y ${conejos} conejos.` }
        ]
      };
    }
  },
  {
    id: 'numeros-amigos',
    level: 4,
    title: 'Números amigos',
    shortDesc: 'Ingresar dos números y determinar si son “amigos”: la suma de los divisores propios del primero es igual al segundo, y viceversa.',
    fullDesc: 'Los números amigos son parejas de enteros positivos tales que la suma de los divisores propios de uno (divisores excluyendo el propio número) es igual al otro.',
    conceptTag: 'Funciones modulares y Teoría de Números',
    iconName: 'HeartHandshake',
    difficulty: 'Desafío / Acertijo',
    exampleText: '220 y 284 son amigos (Suma divisores 220 = 284 y Suma divisores 284 = 220)',
    hintText: 'Crea una función `sumaDivisoresPropios(int n)`. Luego verifica si `suma(a) == b && suma(b) == a`.',
    inputs: [
      { id: 'numA', name: 'numA', label: 'Primer número', type: 'number', defaultValue: 220, min: 1 },
      { id: 'numB', name: 'numB', label: 'Segundo número', type: 'number', defaultValue: 284, min: 1 }
    ],
    cppFileName: 'numeros_amigos.cpp',
    cppCode: `#include <iostream>
using namespace std;

// Función para sumar divisores propios (excluyendo al propio n)
int sumaDivisoresPropios(int n) {
    int suma = 0;
    for (int i = 1; i <= n / 2; i++) {
        if (n % i == 0) {
            suma += i;
        }
    }
    return suma;
}

int main() {
    int a, b;
    cout << "--- NÚMEROS AMIGOS (EIS - UNL) ---" << endl;
    cout << "Ingrese el primer número: ";
    cin >> a;
    cout << "Ingrese el segundo número: ";
    cin >> b;

    int sumaA = sumaDivisoresPropios(a);
    int sumaB = sumaDivisoresPropios(b);

    cout << "\\n[CÁLCULO DE DIVISORES PROPIOS]" << endl;
    cout << "Suma de divisores propios de " << a << ": " << sumaA << endl;
    cout << "Suma de divisores propios de " << b << ": " << sumaB << endl;

    cout << "\\n[VEREDICTO]" << endl;
    if (sumaA == b && sumaB == a && a != b) {
        cout << ">> ¡¡SÍ SON NÚMEROS AMIGOS!! Cumplen la regla mutua." << endl;
    } else {
        cout << ">> NO son números amigos." << endl;
    }

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Calcular divisores propios de A',
        formulaOrCode: 'int sumaA = sumaDivisoresPropios(a);',
        description: 'Para 220: 1+2+4+5+10+11+20+22+44+55+110 = 284.'
      },
      {
        stepNumber: 2,
        title: 'Calcular divisores propios de B',
        formulaOrCode: 'int sumaB = sumaDivisoresPropios(b);',
        description: 'Para 284: 1+2+4+71+142 = 220.'
      },
      {
        stepNumber: 3,
        title: 'Comprobación de amistad mutua',
        formulaOrCode: 'if (sumaA == b && sumaB == a)',
        description: 'Si ambas sumas coinciden cruzadamente, son amigos matemáticos.'
      }
    ],
    solver: (inputs) => {
      const a = parseInt(inputs.numA, 10);
      const b = parseInt(inputs.numB, 10);
      if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        return { success: false, summary: 'Ingresa números enteros positivos.', consoleLines: [] };
      }

      const getDivisores = (num: number) => {
        const divs: number[] = [];
        for (let i = 1; i <= Math.floor(num / 2); i++) {
          if (num % i === 0) divs.push(i);
        }
        return divs;
      };

      const divA = getDivisores(a);
      const divB = getDivisores(b);
      const sumA = divA.reduce((acc, val) => acc + val, 0);
      const sumB = divB.reduce((acc, val) => acc + val, 0);
      const sonAmigos = sumA === b && sumB === a;

      return {
        success: true,
        summary: sonAmigos
          ? `¡${a} y ${b} SÍ son NÚMEROS AMIGOS!`
          : `${a} y ${b} NO son números amigos (Suma de ${a} es ${sumA} y de ${b} es ${sumB}).`,
        details: {
          'Número A': a,
          'Divisores propios de A': `${divA.join(' + ')} = ${sumA}`,
          'Número B': b,
          'Divisores propios de B': `${divB.join(' + ')} = ${sumB}`,
          '¿Son amigos?': sonAmigos ? 'SÍ (Amigos Matemáticos)' : 'NO'
        },
        consoleLines: [
          { type: 'system', text: '$ ./numeros_amigos' },
          { type: 'input', text: `Números: ${a} y ${b}` },
          { type: 'output', text: `Suma div propios de ${a}: ${sumA}` },
          { type: 'output', text: `Suma div propios de ${b}: ${sumB}` },
          { type: sonAmigos ? 'success' : 'info', text: sonAmigos ? '>> ¡SÍ SON AMIGOS!' : '>> NO son amigos.' }
        ]
      };
    }
  },
  {
    id: 'camino-hasta-uno',
    level: 4,
    title: 'Camino hasta uno',
    shortDesc: 'Ingresar un número positivo y repetir: si es par dividirlo por 2; si es impar 3n+1. Finalizar al llegar a 1 mostrando la secuencia y pasos.',
    fullDesc: 'Implementa la famosa Conjetura de Collatz (o problema 3n+1), uno de los problemas abiertos más fascinantes de la matemática.',
    conceptTag: 'Conjetura de Collatz y Bucles Dinámicos',
    iconName: 'TrendingDown',
    difficulty: 'Desafío / Acertijo',
    exampleText: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 (8 pasos)',
    hintText: 'Bucle `while (n != 1)`: si `n % 2 == 0` haces `n /= 2`, de lo contrario `n = 3 * n + 1`. Incrementas un contador de pasos.',
    inputs: [
      { id: 'numero', name: 'numero', label: 'Número entero inicial (> 0)', type: 'number', defaultValue: 6, min: 1, max: 10000 }
    ],
    cppFileName: 'camino_hasta_uno.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cout << "--- CAMINO HASTA UNO: COLLATZ (EIS - UNL) ---" << endl;
    cout << "Ingrese un número entero positivo: ";
    cin >> n;

    if (n <= 0) {
        cout << "Error: Debe ser un número positivo mayor que 0." << endl;
        return 1;
    }

    int pasos = 0;
    cout << "\\nSecuencia: " << n;

    while (n != 1) {
        if (n % 2 == 0) {
            n = n / 2;       // Si es par, dividir por 2
        } else {
            n = (3 * n) + 1; // Si es impar, 3n + 1
        }
        cout << " -> " << n;
        pasos++;
    }

    cout << "\\n\\n[RESULTADO]" << endl;
    cout << "Llegó al número 1 en " << pasos << " pasos." << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Comprobar si es 1',
        formulaOrCode: 'while (n != 1)',
        description: 'El bucle continúa hasta que el valor alcance la unidad.'
      },
      {
        stepNumber: 2,
        title: 'Aplicar regla según paridad',
        formulaOrCode: 'if (n % 2 == 0) n /= 2; else n = 3*n + 1;',
        description: 'Pares decrecen a la mitad; impares crecen multiplicándose por 3 y sumando 1.'
      },
      {
        stepNumber: 3,
        title: 'Contar pasos de la trayectoria',
        formulaOrCode: 'pasos++;',
        description: 'Registramos la longitud de la órbita de Collatz.'
      }
    ],
    solver: (inputs) => {
      const start = parseInt(inputs.numero, 10);
      if (isNaN(start) || start <= 0) {
        return { success: false, summary: 'Ingresa un número entero mayor a 0.', consoleLines: [] };
      }
      let current = start;
      const sequence: number[] = [current];
      let steps = 0;
      let maxVal = current;

      while (current !== 1 && steps < 1000) {
        if (current % 2 === 0) {
          current = current / 2;
        } else {
          current = 3 * current + 1;
        }
        sequence.push(current);
        if (current > maxVal) maxVal = current;
        steps++;
      }

      return {
        success: true,
        summary: `Secuencia de ${start} completada en ${steps} pasos (Pico máximo: ${maxVal}).`,
        details: {
          'Número inicial': start,
          'Pasos totales': steps,
          'Valor pico más alto': maxVal,
          'Secuencia': sequence.join(' → ')
        },
        visualData: { sequence, steps, start, maxVal },
        consoleLines: [
          { type: 'system', text: '$ ./camino_hasta_uno' },
          { type: 'input', text: `Número inicial: ${start}` },
          { type: 'output', text: `Secuencia: ${sequence.slice(0, 15).join(' -> ')}${sequence.length > 15 ? '...' : ''}` },
          { type: 'success', text: `>> Llegó a 1 en ${steps} pasos. Pico: ${maxVal}` }
        ]
      };
    }
  },
  {
    id: 'cajero-logico',
    level: 4,
    title: 'El cajero lógico',
    shortDesc: 'Un cajero debe entregar una cantidad de dinero utilizando la menor cantidad posible de billetes de $10.000, $2.000, $1.000, $500 y $100. Mostrar cuántos billetes entrega de cada valor.',
    fullDesc: 'Implementa un algoritmo voraz (Greedy Algorithm) para el problema del cambio de monedas utilizando las denominaciones oficiales del peso argentino.',
    conceptTag: 'Algoritmo Voraz (Greedy) y Desglose',
    iconName: 'Banknote',
    difficulty: 'Desafío / Acertijo',
    exampleText: 'Monto: $27.800 → 2 de $10.000, 3 de $2.000, 1 de $1.000, 1 de $500, 3 de $100',
    hintText: 'Desde el billete más grande al más chico: `cantidad = monto / valor`, luego actualizas `monto = monto % valor`.',
    inputs: [
      { id: 'monto', name: 'monto', label: 'Monto a retirar ($ múltiplo de 100)', type: 'number', defaultValue: 27800, min: 100, step: 100 }
    ],
    cppFileName: 'cajero_logico.cpp',
    cppCode: `#include <iostream>
using namespace std;

int main() {
    int monto;
    cout << "--- CAJERO AUTOMÁTICO (EIS - UNL) ---" << endl;
    cout << "Ingrese el monto a retirar en pesos ($): ";
    cin >> monto;

    if (monto <= 0 || monto % 100 != 0) {
        cout << "Error: El monto debe ser positivo y múltiplo de $100." << endl;
        return 1;
    }

    int original = monto;

    // Desglose con algoritmo voraz (de mayor a menor valor)
    int b10000 = monto / 10000;
    monto %= 10000;

    int b2000 = monto / 2000;
    monto %= 2000;

    int b1000 = monto / 1000;
    monto %= 1000;

    int b500 = monto / 500;
    monto %= 500;

    int b100 = monto / 100;
    monto %= 100;

    int totalBilletes = b10000 + b2000 + b1000 + b500 + b100;

    cout << "\\n[DESGLOSE DE BILLETES ENTREGADOS]" << endl;
    cout << "Monto total: $" << original << endl;
    cout << "-----------------------------------" << endl;
    if (b10000 > 0) cout << ">> Billetes de $10.000: " << b10000 << endl;
    if (b2000 > 0)  cout << ">> Billetes de $2.000:  " << b2000 << endl;
    if (b1000 > 0)  cout << ">> Billetes de $1.000:  " << b1000 << endl;
    if (b500 > 0)   cout << ">> Billetes de $500:    " << b500 << endl;
    if (b100 > 0)   cout << ">> Billetes de $100:    " << b100 << endl;
    cout << "-----------------------------------" << endl;
    cout << "Total de billetes físicos: " << totalBilletes << endl;

    return 0;
}`,
    algorithmSteps: [
      {
        stepNumber: 1,
        title: 'Estrategia Voraz (Greedy)',
        formulaOrCode: 'int b10000 = monto / 10000; monto %= 10000;',
        description: 'Entregamos siempre la mayor cantidad posible del billete más grande para minimizar la cantidad total de billetes físicos.'
      },
      {
        stepNumber: 2,
        title: 'Actualizar el remanente',
        formulaOrCode: 'monto %= denominacion;',
        description: 'Con el operador módulo obtenemos el dinero que aún falta desglosar.'
      },
      {
        stepNumber: 3,
        title: 'Repetir para 2000, 1000, 500 y 100',
        formulaOrCode: 'b2000, b1000, b500, b100',
        description: 'Completamos el retiro exacto sin saldo sobrante.'
      }
    ],
    solver: (inputs) => {
      const m = parseInt(inputs.monto, 10);
      if (isNaN(m) || m <= 0) {
        return { success: false, summary: 'Monto inválido.', consoleLines: [] };
      }
      if (m % 100 !== 0) {
        return {
          success: false,
          summary: 'El monto debe ser múltiplo de $100 (la menor denominación es $100).',
          consoleLines: [
            { type: 'warn', text: 'Error: El cajero no dispone de monedas ni billetes menores a $100.' }
          ]
        };
      }

      let rem = m;
      const b10000 = Math.floor(rem / 10000);
      rem %= 10000;
      const b2000 = Math.floor(rem / 2000);
      rem %= 2000;
      const b1000 = Math.floor(rem / 1000);
      rem %= 1000;
      const b500 = Math.floor(rem / 500);
      rem %= 500;
      const b100 = Math.floor(rem / 100);
      rem %= 100;

      const totalBilletes = b10000 + b2000 + b1000 + b500 + b100;

      return {
        success: true,
        summary: `Retiro de $${m.toLocaleString('es-AR')}: ${totalBilletes} billetes en total.`,
        details: {
          'Monto total': `$${m.toLocaleString('es-AR')}`,
          'Billetes de $10.000': b10000,
          'Billetes de $2.000': b2000,
          'Billetes de $1.000': b1000,
          'Billetes de $500': b500,
          'Billetes de $100': b100,
          'Cantidad total de billetes': `${totalBilletes} billetes`
        },
        visualData: { m, b10000, b2000, b1000, b500, b100, totalBilletes },
        consoleLines: [
          { type: 'system', text: '$ ./cajero_logico' },
          { type: 'input', text: `Monto: $${m.toLocaleString('es-AR')}` },
          ...(b10000 > 0 ? [{ type: 'output' as const, text: `>> $10.000: ${b10000} billete(s)` }] : []),
          ...(b2000 > 0 ? [{ type: 'output' as const, text: `>> $2.000:  ${b2000} billete(s)` }] : []),
          ...(b1000 > 0 ? [{ type: 'output' as const, text: `>> $1.000:  ${b1000} billete(s)` }] : []),
          ...(b500 > 0 ? [{ type: 'output' as const, text: `>> $500:    ${b500} billete(s)` }] : []),
          ...(b100 > 0 ? [{ type: 'output' as const, text: `>> $100:    ${b100} billete(s)` }] : []),
          { type: 'success', text: `>> Total billetes físicos: ${totalBilletes}` }
        ]
      };
    }
  }
];

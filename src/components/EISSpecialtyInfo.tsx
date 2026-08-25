import React from 'react';
import {
  GraduationCap,
  Building2,
  Award,
  Code2,
  Database,
  Cpu,
  Globe,
  CheckCircle2,
  ExternalLink,
  Users,
  Compass,
  Sparkles
} from 'lucide-react';

export const EISSpecialtyInfo: React.FC = () => {
  const subjects = [
    {
      title: 'Algoritmos y Estructuras de Datos',
      desc: 'Pensamiento computacional profundo, optimización de recursos, C++, algoritmos de ordenamiento y estructuras dinámicas.',
      icon: <Code2 className="w-5 h-5 text-sky-600" />
    },
    {
      title: 'Programación Orientada a Objetos',
      desc: 'Modelado de sistemas complejos con clases, herencia, polimorfismo, diseño de software y arquitecturas modernas.',
      icon: <Cpu className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Bases de Datos Relacionales y NoSQL',
      desc: 'Modelado entidad-relación, normalización, lenguaje SQL, transacciones, optimización y motores de bases de datos.',
      icon: <Database className="w-5 h-5 text-emerald-600" />
    },
    {
      title: 'Desarrollo Web y Móvil Full Stack',
      desc: 'Arquitecturas cliente-servidor, desarrollo frontend interactivo, APIs RESTful, seguridad informática y despliegue en la nube.',
      icon: <Globe className="w-5 h-5 text-amber-600" />
    },
    {
      title: 'Sistemas Embebidos, Redes & IoT',
      desc: 'Programación a bajo nivel, microcontroladores, protocolos de comunicación, redes de datos y automatización industrial.',
      icon: <Cpu className="w-5 h-5 text-indigo-600" />
    },
    {
      title: 'Prácticas Profesionalizantes',
      desc: 'Proyectos reales en equipo, metodologías ágiles (Scrum), vinculación directa con empresas del polo tecnológico santafesino.',
      icon: <Award className="w-5 h-5 text-purple-600" />
    }
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-[#002B49] text-white p-6 sm:p-8 rounded-3xl shadow-xl border-4 border-[#D97706] relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider">
            <span>Escuela Industrial Superior · UNL</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Especialidad Técnico en Programación
          </h2>
          <p className="text-sm sm:text-base text-sky-100 leading-relaxed font-sans">
            Formación técnica secundaria universitaria de máxima excelencia en Santa Fe, anexa a la Facultad de Ingeniería Química (FIQ) de la Universidad Nacional del Litoral. Más de un siglo forjando a los líderes de la ciencia y la tecnología.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://www.eis.unl.edu.ar/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md"
            >
              <span>Sitio Oficial de la EIS</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <span className="text-xs text-sky-300 font-mono">
              Tradición Centenaria desde 1909
            </span>
          </div>
        </div>
      </div>

      {/* Profile & Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#002B49] flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Identidad & Tradición Industrial</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            La EIS combina una rigurosa formación en ciencias exactas y talleres técnicos con laboratorios de informática de última generación, preparando a los estudiantes para los desafíos del mundo real.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Perfil del Egresado</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Capacidad para concebir, diseñar, programar, probar e implementar sistemas informáticos, aplicaciones web, bases de datos y soluciones algorítmicas con altos estándares de calidad.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Proyección Universitaria & Laboral</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Articulación directa con carreras de grado en la UNL (Ingeniería en Informática, Lic. en Sistemas) y una rápida y sólida inserción en la pujante industria del software nacional e internacional.
          </p>
        </div>
      </div>

      {/* Curriculum subjects */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Ejes Formativos de la Especialidad
          </h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Principales materias técnicas y competencias desarrolladas en el Ciclo Técnico Superior:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all space-y-2"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
                  {sub.icon}
                </div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                  {sub.title}
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {sub.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Why study programming */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-900 to-[#002B49] text-white border border-sky-800 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          ¿Por qué elegir la Especialidad en Programación de la Industrial?
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-sky-100">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Formación de base sólida en lógica, matemáticas aplicadas y resolución de problemas.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Talleres prácticos intensivos desde el primer día en laboratorios equipados.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Desarrollo de proyectos interdisciplinarios y participación en olimpiadas de informática.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>Título secundario universitario con validez nacional y prestigio internacional.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

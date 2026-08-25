export type LevelId = 1 | 2 | 3 | 4;

export interface ChallengeInput {
  id: string;
  name: string;
  label: string;
  type: 'number' | 'text' | 'select';
  placeholder?: string;
  defaultValue: string | number;
  min?: number;
  max?: number;
  step?: number;
  options?: { label: string; value: string | number }[];
  helperText?: string;
}

export interface StepExplanation {
  stepNumber: number;
  title: string;
  formulaOrCode: string;
  description: string;
}

export interface ChallengeOutputResult {
  success: boolean;
  message?: string;
  summary: string;
  details?: Record<string, string | number | boolean | string[] | number[]>;
  visualData?: any;
  consoleLines: { type: 'system' | 'input' | 'output' | 'success' | 'warn' | 'info'; text: string }[];
}

export interface Challenge {
  id: string;
  level: LevelId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  conceptTag: string;
  iconName: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado' | 'Desafío / Acertijo';
  exampleText: string;
  hintText: string;
  inputs: ChallengeInput[];
  cppCode: string;
  cppFileName: string;
  algorithmSteps: StepExplanation[];
  solver: (inputs: Record<string, any>) => ChallengeOutputResult;
}

export interface LevelInfo {
  id: LevelId;
  title: string;
  subtitle: string;
  badge: string;
  worldName: string;
  bannerTag: string;
  color: {
    bg: string;
    border: string;
    text: string;
    accent: string;
    badgeBg: string;
  };
  description: string;
  topics: string[];
}

export interface PlayerAvatar {
  id: string;
  name: string;
  role: string;
  emoji: string;
  bgGradient: string;
  bonusTitle: string;
}

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string;
  xpBonus: number;
  isUnlocked: (completedIds: string[], stats: PlayerStats) => boolean;
}

export interface PlayerStats {
  xp: number;
  streak: number;
  quizScore: number;
  arcadeGamesPlayed: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
}


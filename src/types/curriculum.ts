export type TechType = 'html' | 'css' | 'javascript';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type BrowserSupportStatus = 'Stable' | 'Modern Baseline' | 'Check Compatibility';

export interface LessonAttributeOrValue {
  name: string;
  description: string;
  example?: string;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonRecord {
  id: string;
  tech: TechType;
  categoryId: string;
  categoryName: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  keywords: string[];
  explanation: string;
  purpose: string;
  syntax: string;
  attributesOrValues?: LessonAttributeOrValue[];
  codeExample: string;
  executionSteps?: string[];
  expectedOutput: string;
  useCases: string[];
  tips: string[];
  commonMistakes?: string[];
  browserSupport?: BrowserSupportStatus;
  relatedIds: string[];
  miniChallenge?: {
    prompt: string;
    hint: string;
  };
  quiz?: LessonQuizQuestion;
}

export interface CategoryMeta {
  id: string;
  tech: TechType;
  name: string;
  description: string;
  order: number;
}

export interface LearningPathStep {
  title: string;
  description: string;
  lessonIds: string[];
}

export interface LearningPath {
  id: string;
  tech: TechType;
  title: string;
  description: string;
  steps: LearningPathStep[];
}

export interface CheatsheetEntry {
  syntax: string;
  purpose: string;
  example: string;
  lessonId?: string;
}

export interface CheatsheetData {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
  entries: CheatsheetEntry[];
}

export interface UserLearningState {
  completedIds: string[];
  visitedIds: string[];
  bookmarkedIds: string[];
  recentlyViewed: Array<{ id: string; viewedAt: string }>;
  notes: Record<string, string>;
  typingSoundEnabled: boolean;
  quizHistory: Array<{
    id: string;
    categoryLabel: string;
    score: number;
    total: number;
    mode: 'quiz' | 'practice';
    completedAt: string;
  }>;
}

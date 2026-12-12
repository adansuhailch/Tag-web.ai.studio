import { LessonQuizQuestion, LessonRecord, TechType } from '../types/curriculum';
import { ALL_CATEGORIES, CSS_CATEGORIES, HTML_CATEGORIES, JS_CATEGORIES } from './categories';
import { CSS_LESSONS } from './cssLessons';
import { HTML_LESSONS_CORE } from './htmlLessons';
import { HTML_LESSONS_EXTRA } from './htmlLessonsExtra';
import { JS_LESSONS_PART1 } from './jsLessonsPart1';
import { JS_LESSONS_PART2 } from './jsLessonsPart2';
import { LEARNING_PATHS } from './learningPaths';

export const HTML_LESSONS: LessonRecord[] = [...HTML_LESSONS_CORE, ...HTML_LESSONS_EXTRA];
export const JS_LESSONS: LessonRecord[] = [...JS_LESSONS_PART1, ...JS_LESSONS_PART2];

export const ALL_LESSONS: LessonRecord[] = [
  ...HTML_LESSONS,
  ...CSS_LESSONS,
  ...JS_LESSONS,
];

const LESSON_MAP = new Map<string, LessonRecord>(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson])
);

export function getLessonById(id: string): LessonRecord | undefined {
  return LESSON_MAP.get(id);
}

export function getLessonsByTech(tech: TechType): LessonRecord[] {
  return ALL_LESSONS.filter((l) => l.tech === tech);
}

export function getLessonsByCategory(categoryId: string): LessonRecord[] {
  return ALL_LESSONS.filter((l) => l.categoryId === categoryId);
}

export function getAdjacentLessons(lessonId: string): {
  prev: LessonRecord | null;
  next: LessonRecord | null;
} {
  const current = LESSON_MAP.get(lessonId);
  if (!current) return { prev: null, next: null };
  const techLessons = getLessonsByTech(current.tech);
  const idx = techLessons.findIndex((l) => l.id === lessonId);
  return {
    prev: idx > 0 ? techLessons[idx - 1] : null,
    next: idx >= 0 && idx < techLessons.length - 1 ? techLessons[idx + 1] : null,
  };
}

export interface SearchResultItem {
  lesson: LessonRecord;
  score: number;
  matchedIn: string;
}

export function searchCurriculum(
  query: string,
  options?: { tech?: TechType; limit?: number }
): SearchResultItem[] {
  const q = query.trim().toLowerCase();
  const pool = options?.tech ? getLessonsByTech(options.tech) : ALL_LESSONS;
  if (!q) {
    return pool.slice(0, options?.limit ?? 12).map((lesson) => ({
      lesson,
      score: 0,
      matchedIn: lesson.categoryName,
    }));
  }

  const results: SearchResultItem[] = [];
  for (const lesson of pool) {
    const titleLower = lesson.title.toLowerCase();
    const idLower = lesson.id.toLowerCase();
    const subtitleLower = lesson.subtitle.toLowerCase();
    const categoryLower = lesson.categoryName.toLowerCase();
    const explanationLower = lesson.explanation.toLowerCase();
    const keywordsLower = lesson.keywords.map((k) => k.toLowerCase());

    let score = 0;
    let matchedIn = '';

    if (titleLower === q || idLower === q) {
      score = 100;
      matchedIn = 'Exact Title';
    } else if (titleLower.startsWith(q) || titleLower.includes(`<${q}>`)) {
      score = 85;
      matchedIn = 'Title';
    } else if (titleLower.includes(q)) {
      score = 70;
      matchedIn = 'Title';
    } else if (keywordsLower.some((k) => k === q)) {
      score = 65;
      matchedIn = 'Keyword';
    } else if (keywordsLower.some((k) => k.includes(q))) {
      score = 50;
      matchedIn = 'Keyword';
    } else if (categoryLower.includes(q)) {
      score = 40;
      matchedIn = 'Category';
    } else if (subtitleLower.includes(q)) {
      score = 30;
      matchedIn = 'Summary';
    } else if (explanationLower.includes(q)) {
      score = 18;
      matchedIn = 'Lesson Text';
    }

    if (score > 0) {
      results.push({ lesson, score, matchedIn });
    }
  }

  results.sort((a, b) => b.score - a.score || a.lesson.title.localeCompare(b.lesson.title));
  return options?.limit ? results.slice(0, options.limit) : results;
}

export interface QuizPoolQuestion extends LessonQuizQuestion {
  lessonId: string;
  lessonTitle: string;
  tech: TechType;
  categoryId: string;
  categoryName: string;
  difficulty: LessonRecord['difficulty'];
}

export function getAllQuizQuestions(): QuizPoolQuestion[] {
  const pool: QuizPoolQuestion[] = [];
  for (const lesson of ALL_LESSONS) {
    if (
      lesson.quiz &&
      lesson.quiz.question &&
      Array.isArray(lesson.quiz.options) &&
      lesson.quiz.options.length >= 2 &&
      typeof lesson.quiz.correctIndex === 'number' &&
      lesson.quiz.correctIndex >= 0 &&
      lesson.quiz.correctIndex < lesson.quiz.options.length
    ) {
      pool.push({
        ...lesson.quiz,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        tech: lesson.tech,
        categoryId: lesson.categoryId,
        categoryName: lesson.categoryName,
        difficulty: lesson.difficulty,
      });
    }
  }
  return pool;
}

export function validateCurriculumIntegrity(): {
  valid: boolean;
  issues: string[];
  counts: {
    html: number;
    css: number;
    javascript: number;
    total: number;
    quizzes: number;
    categories: number;
  };
} {
  const issues: string[] = [];
  const validCategoryIds = new Set(ALL_CATEGORIES.map((c) => c.id));
  const seenIds = new Set<string>();

  for (const lesson of ALL_LESSONS) {
    if (seenIds.has(lesson.id)) {
      issues.push(`Duplicate lesson ID: ${lesson.id}`);
    }
    seenIds.add(lesson.id);

    if (!validCategoryIds.has(lesson.categoryId)) {
      issues.push(`Lesson ${lesson.id} references unknown categoryId: ${lesson.categoryId}`);
    }

    for (const rel of lesson.relatedIds) {
      if (!LESSON_MAP.has(rel)) {
        issues.push(`Lesson ${lesson.id} references missing relatedId: ${rel}`);
      }
    }
  }

  for (const path of LEARNING_PATHS) {
    for (const step of path.steps) {
      for (const lid of step.lessonIds) {
        if (!LESSON_MAP.has(lid)) {
          issues.push(`LearningPath ${path.id} references missing lessonId: ${lid}`);
        }
      }
    }
  }

  return {
    valid: issues.length === 0,
    issues,
    counts: {
      html: HTML_LESSONS.length,
      css: CSS_LESSONS.length,
      javascript: JS_LESSONS.length,
      total: ALL_LESSONS.length,
      quizzes: getAllQuizQuestions().length,
      categories: HTML_CATEGORIES.length + CSS_CATEGORIES.length + JS_CATEGORIES.length,
    },
  };
}

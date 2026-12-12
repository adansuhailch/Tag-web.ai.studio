import { getLessonById } from '../data/curriculumIndex';
import { UserLearningState } from '../types/curriculum';

const STORAGE_KEY = 'tagweb_learning_state_v2';

export const DEFAULT_LEARNING_STATE: UserLearningState = {
  completedIds: [],
  visitedIds: [],
  bookmarkedIds: [],
  recentlyViewed: [],
  notes: {},
  typingSoundEnabled: false,
  quizHistory: [],
};

export function loadLearningState(): UserLearningState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LEARNING_STATE;
    const parsed = JSON.parse(raw) as Partial<UserLearningState>;
    return {
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      visitedIds: Array.isArray(parsed.visitedIds)
        ? parsed.visitedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      recentlyViewed: Array.isArray(parsed.recentlyViewed)
        ? parsed.recentlyViewed.filter(
            (item): item is { id: string; viewedAt: string } =>
              !!item &&
              typeof item.id === 'string' &&
              typeof item.viewedAt === 'string' &&
              !!getLessonById(item.id)
          )
        : [],
      notes:
        parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)
          ? Object.fromEntries(
              Object.entries(parsed.notes).filter(
                ([k, v]) => typeof k === 'string' && typeof v === 'string'
              )
            )
          : {},
      typingSoundEnabled: Boolean(parsed.typingSoundEnabled),
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 30) : [],
    };
  } catch {
    return DEFAULT_LEARNING_STATE;
  }
}

export function saveLearningState(state: UserLearningState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or restricted mode — fail safely without crashing UI
  }
}

export function validateImportedLearningState(rawJson: string): UserLearningState | null {
  try {
    const parsed = JSON.parse(rawJson) as Partial<UserLearningState>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      visitedIds: Array.isArray(parsed.visitedIds)
        ? parsed.visitedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds.filter((id): id is string => typeof id === 'string' && !!getLessonById(id))
        : [],
      recentlyViewed: Array.isArray(parsed.recentlyViewed)
        ? parsed.recentlyViewed.filter(
            (item): item is { id: string; viewedAt: string } =>
              !!item &&
              typeof item.id === 'string' &&
              typeof item.viewedAt === 'string' &&
              !!getLessonById(item.id)
          )
        : [],
      notes:
        parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)
          ? Object.fromEntries(
              Object.entries(parsed.notes).filter(
                ([k, v]) => typeof k === 'string' && typeof v === 'string' && !!getLessonById(k)
              )
            )
          : {},
      typingSoundEnabled: Boolean(parsed.typingSoundEnabled),
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 30) : [],
    };
  } catch {
    return null;
  }
}

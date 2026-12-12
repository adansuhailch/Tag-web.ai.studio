import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { UserLearningState } from '../types/curriculum';
import {
  DEFAULT_LEARNING_STATE,
  loadLearningState,
  saveLearningState,
  validateImportedLearningState,
} from '../utils/storage';

interface LearningContextValue {
  state: UserLearningState;
  isEditingCode: boolean;
  setIsEditingCode: (editing: boolean) => void;
  markVisited: (lessonId: string) => void;
  toggleCompleted: (lessonId: string) => void;
  toggleBookmark: (lessonId: string) => void;
  saveNote: (lessonId: string, noteText: string) => void;
  toggleTypingSound: () => void;
  addQuizResult: (entry: {
    categoryLabel: string;
    score: number;
    total: number;
    mode: 'quiz' | 'practice';
  }) => void;
  exportData: () => string;
  importData: (rawJson: string) => boolean;
  resetAllData: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserLearningState>(() => loadLearningState());
  const [isEditingCode, setIsEditingCode] = useState(false);

  useEffect(() => {
    saveLearningState(state);
  }, [state]);

  const markVisited = useCallback((lessonId: string) => {
    setState((prev) => {
      const visitedIds = prev.visitedIds.includes(lessonId)
        ? prev.visitedIds
        : [...prev.visitedIds, lessonId];
      const filteredRecent = prev.recentlyViewed.filter((item) => item.id !== lessonId);
      const recentlyViewed = [
        { id: lessonId, viewedAt: new Date().toISOString() },
        ...filteredRecent,
      ].slice(0, 20);
      return { ...prev, visitedIds, recentlyViewed };
    });
  }, []);

  const toggleCompleted = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedIds.includes(lessonId);
      const completedIds = exists
        ? prev.completedIds.filter((id) => id !== lessonId)
        : [...prev.completedIds, lessonId];
      return { ...prev, completedIds };
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(lessonId);
      const bookmarkedIds = exists
        ? prev.bookmarkedIds.filter((id) => id !== lessonId)
        : [...prev.bookmarkedIds, lessonId];
      return { ...prev, bookmarkedIds };
    });
  }, []);

  const saveNote = useCallback((lessonId: string, noteText: string) => {
    setState((prev) => {
      const notes = { ...prev.notes };
      if (noteText.trim() === '') {
        delete notes[lessonId];
      } else {
        notes[lessonId] = noteText;
      }
      return { ...prev, notes };
    });
  }, []);

  const toggleTypingSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      typingSoundEnabled: !prev.typingSoundEnabled,
    }));
  }, []);

  const addQuizResult = useCallback(
    (entry: {
      categoryLabel: string;
      score: number;
      total: number;
      mode: 'quiz' | 'practice';
    }) => {
      setState((prev) => ({
        ...prev,
        quizHistory: [
          {
            id: `${Date.now()}`,
            ...entry,
            completedAt: new Date().toISOString(),
          },
          ...prev.quizHistory,
        ].slice(0, 30),
      }));
    },
    []
  );

  const exportData = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importData = useCallback((rawJson: string) => {
    const validated = validateImportedLearningState(rawJson);
    if (!validated) return false;
    setState(validated);
    return true;
  }, []);

  const resetAllData = useCallback(() => {
    setState(DEFAULT_LEARNING_STATE);
  }, []);

  return (
    <LearningContext.Provider
      value={{
        state,
        isEditingCode,
        setIsEditingCode,
        markVisited,
        toggleCompleted,
        toggleBookmark,
        saveNote,
        toggleTypingSound,
        addQuizResult,
        exportData,
        importData,
        resetAllData,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}

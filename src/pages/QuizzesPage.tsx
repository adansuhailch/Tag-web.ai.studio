import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { ALL_CATEGORIES } from '../data/categories';
import { getAllQuizQuestions, QuizPoolQuestion } from '../data/curriculumIndex';
import { DifficultyLevel, TechType } from '../types/curriculum';
import { buildLessonUrl } from '../utils/router';

interface QuizzesPageProps {
  initialTech?: TechType;
  initialCategoryId?: string;
  navigate: (to: string) => void;
}

interface AnsweredRecord {
  question: QuizPoolQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

function shuffleList<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizzesPage: React.FC<QuizzesPageProps> = ({
  initialTech,
  initialCategoryId,
  navigate,
}) => {
  const { addQuizResult } = useLearning();
  const allPool = useMemo(() => getAllQuizQuestions(), []);

  // Setup configuration
  const [techFilter, setTechFilter] = useState<TechType | 'mixed'>(initialTech || 'mixed');
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategoryId || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [mode, setMode] = useState<'quiz' | 'practice'>('quiz');
  const [randomize, setRandomize] = useState(true);
  const [questionCount, setQuestionCount] = useState<number>(10);

  // Active session state
  const [sessionQuestions, setSessionQuestions] = useState<QuizPoolQuestion[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [validationErr, setValidationErr] = useState('');
  const [checkedCurrent, setCheckedCurrent] = useState(false);
  const [answers, setAnswers] = useState<AnsweredRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const availableCategories = useMemo(() => {
    const validIds = new Set(
      allPool
        .filter((q) => techFilter === 'mixed' || q.tech === techFilter)
        .map((q) => q.categoryId)
    );
    return ALL_CATEGORIES.filter((c) => validIds.has(c.id));
  }, [allPool, techFilter]);

  const matchingQuestions = useMemo(() => {
    return allPool.filter((q) => {
      if (techFilter !== 'mixed' && q.tech !== techFilter) return false;
      if (categoryFilter !== 'all' && q.categoryId !== categoryFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [allPool, techFilter, categoryFilter, difficultyFilter]);

  const startSession = () => {
    if (matchingQuestions.length === 0) return;
    const ordered = randomize ? shuffleList(matchingQuestions) : matchingQuestions;
    const sliced = questionCount === 0 ? ordered : ordered.slice(0, questionCount);
    setSessionQuestions(sliced);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setValidationErr('');
    setCheckedCurrent(false);
    setAnswers([]);
    setFinished(false);
  };

  const resetToSetup = () => {
    setSessionQuestions(null);
    setFinished(false);
    setAnswers([]);
    setSelectedIndex(null);
    setValidationErr('');
    setCheckedCurrent(false);
  };

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionQuestions) return;
    const currentQ = sessionQuestions[currentIndex];
    if (selectedIndex === null || selectedIndex < 0 || selectedIndex >= currentQ.options.length) {
      setValidationErr('Select one option before checking your answer.');
      return;
    }
    setValidationErr('');
    setCheckedCurrent(true);

    const isCorrect = selectedIndex === currentQ.correctIndex;
    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.question.id !== currentQ.id);
      return [...filtered, { question: currentQ, selectedIndex, isCorrect }];
    });
  };

  const handleNext = () => {
    if (!sessionQuestions) return;
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setValidationErr('');
      setCheckedCurrent(false);
    } else {
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const catLabel =
        categoryFilter !== 'all'
          ? ALL_CATEGORIES.find((c) => c.id === categoryFilter)?.name || 'Category Quiz'
          : techFilter === 'mixed'
          ? 'Mixed Web Quiz'
          : `${techFilter.toUpperCase()} Quiz`;
      addQuizResult({
        categoryLabel: catLabel,
        score: correctCount,
        total: sessionQuestions.length,
        mode,
      });
      setFinished(true);
    }
  };

  // ==================== VIEW 1: SETUP ====================
  if (!sessionQuestions) {
    return (
      <div className="quiz-page quiz-page--setup mx-auto max-w-[1000px] px-4 py-8 sm:px-6">
        <div className="border-b border-[#1e293b] pb-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64ffda]">
            Unified Assessment &amp; Practice Engine
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">
            Interactive Quizzes
          </h1>
          <p className="mt-2 text-sm text-[#94a3b8]">
            Choose a technology, specific category, difficulty, and mode. Every wrong answer explains the underlying concept so you learn from mistakes.
          </p>
        </div>

        <div className="card-surface mt-6 p-6 space-y-6">
          {/* Technology Selector */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#f8fafc]">1. Topic Scope</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  { id: 'mixed', label: 'Mixed (All)' },
                  { id: 'html', label: 'HTML' },
                  { id: 'css', label: 'CSS' },
                  { id: 'javascript', label: 'JavaScript' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setTechFilter(opt.id);
                    setCategoryFilter('all');
                  }}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    techFilter === opt.id
                      ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                      : 'border-[#1e293b] bg-[#010409] text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category + Difficulty */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quiz-cat" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
                2. Category
              </label>
              <select
                id="quiz-cat"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2.5 text-xs text-[#f8fafc]"
              >
                <option value="all">All Categories in Selection</option>
                {availableCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quiz-diff" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
                3. Difficulty
              </label>
              <select
                id="quiz-diff"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as DifficultyLevel | 'all')}
                className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2.5 text-xs text-[#f8fafc]"
              >
                <option value="all">All Difficulties</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Mode + Question Count + Randomize */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">4. Mode</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode('quiz')}
                  className={`rounded-lg border py-2 text-xs font-semibold ${
                    mode === 'quiz'
                      ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                      : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                  }`}
                >
                  Scored Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`rounded-lg border py-2 text-xs font-semibold ${
                    mode === 'practice'
                      ? 'border-[#6366f1] bg-[#6366f1]/20 text-[#f8fafc]'
                      : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                  }`}
                >
                  Practice Mode
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="quiz-count" className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">
                5. Question Limit
              </label>
              <select
                id="quiz-count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2 text-xs text-[#f8fafc]"
              >
                <option value={5}>5 Questions</option>
                <option value={10}>10 Questions</option>
                <option value={15}>15 Questions</option>
                <option value={0}>All Matching ({matchingQuestions.length})</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#f8fafc]">6. Order</label>
              <button
                type="button"
                onClick={() => setRandomize((r) => !r)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2 text-xs font-semibold ${
                  randomize
                    ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                    : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{randomize ? 'Randomized' : 'Sequential'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1e293b] pt-5">
            <p className="text-xs text-[#94a3b8] tabular-nums">
              {matchingQuestions.length} matching verified questions available
            </p>
            <button
              type="button"
              disabled={matchingQuestions.length === 0}
              onClick={startSession}
              className="inline-flex items-center gap-2 rounded-lg bg-[#64ffda] px-5 py-2.5 text-sm font-bold text-[#010409] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Start {mode === 'practice' ? 'Practice Session' : 'Quiz'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== VIEW 2: FINAL REPORT ====================
  if (finished) {
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const incorrectList = answers.filter((a) => !a.isCorrect);
    const total = sessionQuestions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    return (
      <div className="quiz-page quiz-page--active mx-auto max-w-[900px] px-4 py-8 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <p className="font-mono text-xs uppercase text-[#64ffda]">
            {mode === 'practice' ? 'Practice Complete' : 'Quiz Report'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc] tabular-nums">
            Score: {correctCount} / {total} ({pct}%)
          </h1>
          <p className="mt-2 text-sm text-[#94a3b8] tabular-nums">
            Correct: {correctCount} · Incorrect: {incorrectList.length}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-2 rounded-lg bg-[#64ffda] px-4 py-2 text-xs font-bold text-[#010409]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry Same Settings</span>
            </button>
            <button
              type="button"
              onClick={resetToSetup}
              className="rounded-lg border border-[#1e293b] bg-[#0d1117] px-4 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
            >
              Choose Different Category
            </button>
          </div>

          {incorrectList.length > 0 && (
            <div className="mt-8 border-t border-[#1e293b] pt-6">
              <h2 className="font-display text-lg font-bold text-[#f8fafc]">
                Review Missed Questions ({incorrectList.length})
              </h2>
              <div className="mt-4 space-y-4">
                {incorrectList.map((item) => (
                  <div
                    key={item.question.id}
                    className="rounded-lg border border-amber-400/40 bg-[#0d1117] p-4 text-xs"
                  >
                    <p className="text-[#94a3b8]">
                      {item.question.categoryName} · {item.question.lessonTitle}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#f8fafc]">
                      {item.question.question}
                    </p>
                    <p className="mt-2 text-red-300">
                      Your answer: {item.question.options[item.selectedIndex]}
                    </p>
                    <p className="mt-1 text-[#64ffda]">
                      Correct answer: {item.question.options[item.question.correctIndex]}
                    </p>
                    <p className="mt-2 text-[#cbd5e1]">{item.question.explanation}</p>
                    <button
                      type="button"
                      onClick={() => navigate(buildLessonUrl(item.question.tech, item.question.lessonId))}
                      className="mt-3 inline-flex items-center gap-1 font-semibold text-[#64ffda] hover:underline"
                    >
                      <span>Review Lesson: {item.question.lessonTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== VIEW 3: ACTIVE QUESTION ====================
  const currentQ = sessionQuestions[currentIndex];
  const runningCorrect = answers.filter((a) => a.isCorrect).length;
  const runningIncorrect = answers.filter((a) => !a.isCorrect).length;

  return (
    <div className="quiz-page quiz-page--results mx-auto max-w-[820px] px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#94a3b8] tabular-nums">
        <span>
          Question {currentIndex + 1} of {sessionQuestions.length} · {currentQ.categoryName} ·{' '}
          {currentQ.difficulty}
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[#64ffda]">Correct: {runningCorrect}</span>
          <span className="text-red-300">Incorrect: {runningIncorrect}</span>
          <button
            type="button"
            onClick={resetToSetup}
            className="underline hover:text-[#f8fafc]"
          >
            Exit
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmitAnswer} className="card-surface mt-4 p-6">
        <p className="font-mono text-xs text-[#64ffda]">{currentQ.lessonTitle}</p>
        <h1 className="mt-2 font-display text-xl font-bold text-[#f8fafc]">
          {currentQ.question}
        </h1>

        <div className="mt-5 space-y-2.5">
          {currentQ.options.map((option, idx) => {
            const isPicked = selectedIndex === idx;
            const isCorrectOpt = idx === currentQ.correctIndex;
            let stateClasses = 'border-[#1e293b] bg-[#0d1117] hover:border-[#334155]';
            if (checkedCurrent) {
              if (isCorrectOpt) stateClasses = 'border-[#64ffda] bg-[#64ffda]/10';
              else if (isPicked) stateClasses = 'border-red-400 bg-red-400/10';
            } else if (isPicked) {
              stateClasses = 'border-[#6366f1] bg-[#6366f1]/15';
            }

            return (
              <label
                key={idx}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm text-[#f8fafc] transition-colors ${stateClasses}`}
              >
                <input
                  type="radio"
                  name="active-quiz-opt"
                  checked={isPicked}
                  disabled={checkedCurrent}
                  onChange={() => {
                    setSelectedIndex(idx);
                    setValidationErr('');
                  }}
                  className="accent-[#64ffda]"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>

        {validationErr && (
          <p role="alert" className="mt-3 text-xs font-medium text-amber-300">
            {validationErr}
          </p>
        )}

        {checkedCurrent && (
          <div
            role="status"
            className={`mt-5 rounded-lg border p-4 text-xs ${
              selectedIndex === currentQ.correctIndex
                ? 'border-[#64ffda]/50 bg-[#64ffda]/10'
                : 'border-amber-400/50 bg-amber-400/10'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-[#f8fafc]">
              {selectedIndex === currentQ.correctIndex ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#64ffda]" />
                  <span>Correct Answer</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-amber-300" />
                  <span>Incorrect — Concept Explanation</span>
                </>
              )}
            </div>
            <p className="mt-1.5 leading-relaxed text-[#cbd5e1]">{currentQ.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          {!checkedCurrent ? (
            <button
              type="submit"
              className="rounded-lg bg-[#64ffda] px-5 py-2.5 text-xs font-bold text-[#010409] hover:opacity-90"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#64ffda] px-5 py-2.5 text-xs font-bold text-[#010409] hover:opacity-90"
            >
              <span>
                {currentIndex + 1 < sessionQuestions.length ? 'Next Question' : 'View Final Report'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

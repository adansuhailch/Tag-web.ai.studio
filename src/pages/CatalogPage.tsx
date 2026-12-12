import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, CheckCircle2, Play, Search } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { CSS_CATEGORIES, HTML_CATEGORIES, JS_CATEGORIES } from '../data/categories';
import { getLessonById, getLessonsByTech } from '../data/curriculumIndex';
import { DifficultyLevel, TechType } from '../types/curriculum';
import { buildCatalogUrl, buildLessonUrl } from '../utils/router';

interface CatalogPageProps {
  tech: TechType;
  initialCategoryId?: string;
  navigate: (to: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  tech,
  initialCategoryId,
  navigate,
}) => {
  const { state, toggleBookmark } = useLearning();
  const [selectedCat, setSelectedCat] = useState<string>(initialCategoryId || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [query, setQuery] = useState('');

  React.useEffect(() => {
    setSelectedCat(initialCategoryId || 'all');
  }, [initialCategoryId, tech]);

  const categories = useMemo(
    () => (tech === 'html' ? HTML_CATEGORIES : tech === 'css' ? CSS_CATEGORIES : JS_CATEGORIES),
    [tech]
  );

  const allTechLessons = useMemo(() => getLessonsByTech(tech), [tech]);

  const progressStats = useMemo(() => {
    const total = allTechLessons.length;
    const completed = allTechLessons.filter((l) => state.completedIds.includes(l.id)).length;
    const visited = allTechLessons.filter((l) => state.visitedIds.includes(l.id)).length;
    const remaining = Math.max(0, total - completed);
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, visited, remaining, percent };
  }, [allTechLessons, state.completedIds, state.visitedIds]);

  const lastTechLesson = useMemo(() => {
    const found = state.recentlyViewed.find((item) => {
      const lesson = getLessonById(item.id);
      return lesson?.tech === tech;
    });
    return found ? getLessonById(found.id) : undefined;
  }, [state.recentlyViewed, tech]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTechLessons.filter((lesson) => {
      if (selectedCat !== 'all' && lesson.categoryId !== selectedCat) return false;
      if (difficultyFilter !== 'all' && lesson.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.categoryName.toLowerCase().includes(q) ||
        lesson.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [allTechLessons, selectedCat, difficultyFilter, query]);

  const accentText =
    tech === 'html' ? 'text-[#e34c26]' : tech === 'css' ? 'text-[#60a5fa]' : 'text-[#f7df1e]';
  const accentBg =
    tech === 'html' ? 'bg-[#e34c26]' : tech === 'css' ? 'bg-[#264de4]' : 'bg-[#f7df1e]';
  const techHeading =
    tech === 'html'
      ? 'HTML Reference Library'
      : tech === 'css'
      ? 'CSS Learning System'
      : 'JavaScript Learning Hub';

  return (
    <div className={`catalog-page catalog-page--${tech} mx-auto max-w-[1280px] px-4 py-8 sm:px-6`}>
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1e293b] pb-6 md:flex-row md:items-end">
        <div>
          <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${accentText}`}>
            {categories.length} Categories · {allTechLessons.length} Topics
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">{techHeading}</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
            {tech === 'html' &&
              'Explore semantic tags, document structure, forms, tables, lists, and HTML5 media with live CodeMirror examples.'}
            {tech === 'css' &&
              'Browse CSS properties, accepted values, browser compatibility notes, and open interactive Flexbox/Grid playgrounds.'}
            {tech === 'javascript' &&
              'Complete 63-topic JavaScript curriculum covering language basics, functions, arrays, DOM, events, async/await, and Browser APIs.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {lastTechLesson && (
            <button
              type="button"
              onClick={() => navigate(buildLessonUrl(lastTechLesson.tech, lastTechLesson.id))}
              className="inline-flex items-center gap-2 rounded-lg border border-[#64ffda]/50 bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-[#64ffda] hover:bg-[#64ffda] hover:text-[#010409]"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume: {lastTechLesson.title}</span>
            </button>
          )}
          {tech === 'css' && (
            <button
              type="button"
              onClick={() => navigate('/playgrounds')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#264de4] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              <span>Open CSS Playgrounds →</span>
            </button>
          )}
          {tech === 'html' && (
            <button
              type="button"
              onClick={() => navigate('/cheatsheets')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#e34c26]"
            >
              <span>HTML Cheatsheets (PDF)</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress System (Shown prominently on all hubs, especially JavaScript Hub) */}
      <section aria-label="Track Progress" className="card-surface mt-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm tabular-nums">
            <div>
              <span className="text-xs text-[#94a3b8]">Completed</span>
              <p className={`font-mono text-lg font-bold ${accentText}`}>
                {progressStats.completed} / {progressStats.total}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#94a3b8]">Visited</span>
              <p className="font-mono text-lg font-bold text-[#f8fafc]">{progressStats.visited}</p>
            </div>
            <div>
              <span className="text-xs text-[#94a3b8]">Remaining</span>
              <p className="font-mono text-lg font-bold text-[#94a3b8]">{progressStats.remaining}</p>
            </div>
          </div>
          <div className="w-full sm:w-64">
            <div className="flex justify-between text-xs text-[#94a3b8] tabular-nums">
              <span>Track Mastery</span>
              <span className="font-mono font-bold text-[#f8fafc]">{progressStats.percent}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#010409]">
              <div
                className={`h-full transition-all duration-300 ${accentBg}`}
                style={{ width: `${progressStats.percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Category Progress Strip */}
        <div className="mt-4 grid gap-2 border-t border-[#1e293b] pt-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => {
            const catLessons = allTechLessons.filter((l) => l.categoryId === cat.id);
            const catDone = catLessons.filter((l) => state.completedIds.includes(l.id)).length;
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  const next = active ? 'all' : cat.id;
                  setSelectedCat(next);
                  navigate(buildCatalogUrl(tech, next === 'all' ? undefined : next));
                }}
                className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-[#64ffda] bg-[#010409]'
                    : 'border-[#1e293b] bg-[#0d1117] hover:border-[#334155]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-[#f8fafc]">{cat.name}</span>
                  <span className="shrink-0 font-mono text-[11px] text-[#94a3b8] tabular-nums">
                    {catDone}/{catLessons.length}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search + Filters */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${tech.toUpperCase()} topics...`}
            aria-label={`Search ${tech.toUpperCase()} topics`}
            className="w-full bg-transparent text-sm text-[#f8fafc] placeholder-[#94a3b8] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0b0f19] p-1">
          {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficultyFilter(lvl)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                difficultyFilter === lvl
                  ? 'bg-[#64ffda] text-[#010409]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {lvl === 'all' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Cards Grid */}
      {filteredLessons.length === 0 ? (
        <div className="card-surface mt-8 p-10 text-center">
          <p className="text-base font-semibold text-[#f8fafc]">No matching topics found</p>
          <p className="mt-1 text-sm text-[#94a3b8]">
            Clear your search or switch category/difficulty filters to view all topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCat('all');
              setDifficultyFilter('all');
              setQuery('');
              navigate(buildCatalogUrl(tech));
            }}
            className="mt-4 rounded-lg bg-[#64ffda] px-4 py-2 text-xs font-bold text-[#010409]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLessons.map((lesson) => {
            const isCompleted = state.completedIds.includes(lesson.id);
            const isVisited = state.visitedIds.includes(lesson.id);
            const isBookmarked = state.bookmarkedIds.includes(lesson.id);

            return (
              <div
                key={lesson.id}
                className="card-surface group flex flex-col justify-between p-5 transition-colors hover:border-[#64ffda]/60"
              >
                <div>
                  {/* Zero-pill unboxed metadata row */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#94a3b8]">
                    <div className="flex min-w-0 items-center gap-1.5 truncate">
                      <span className={`font-medium ${accentText}`}>{lesson.categoryName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.difficulty}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 text-[#64ffda]" aria-label="Completed" />
                      ) : isVisited ? (
                        <span className="text-[11px] text-[#94a3b8]">Visited</span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => toggleBookmark(lesson.id)}
                        aria-label={isBookmarked ? `Remove bookmark for ${lesson.title}` : `Bookmark ${lesson.title}`}
                        className={`rounded p-1 transition-colors ${
                          isBookmarked ? 'text-[#64ffda]' : 'text-[#94a3b8] hover:text-[#f8fafc]'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(buildLessonUrl(lesson.tech, lesson.id))}
                    className="mt-2 block w-full text-left"
                  >
                    <h2 className="font-display text-lg font-bold text-[#f8fafc] group-hover:text-[#64ffda]">
                      {lesson.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#94a3b8]">
                      {lesson.subtitle}
                    </p>
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1e293b] pt-3">
                  <button
                    type="button"
                    onClick={() => navigate(buildLessonUrl(lesson.tech, lesson.id))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64ffda] hover:underline"
                  >
                    <span>Open Lesson &amp; Editor</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {lesson.browserSupport && (
                    <span className="text-[11px] text-[#94a3b8]">{lesson.browserSupport}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

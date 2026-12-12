import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchCurriculum } from '../data/curriculumIndex';
import { TechType } from '../types/curriculum';
import { buildLessonUrl } from '../utils/router';

interface UniversalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (to: string) => void;
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lowerText = text.toLowerCase();
  const lowerQ = q.toLowerCase();
  const idx = lowerText.indexOf(lowerQ);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-[#64ffda]/25 px-0.5 text-[#64ffda]">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export const UniversalSearchModal: React.FC<UniversalSearchModalProps> = ({
  isOpen,
  onClose,
  navigate,
}) => {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [techFilter, setTechFilter] = useState<TechType | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawQuery);
      setActiveIndex(0);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [rawQuery]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setRawQuery('');
      setDebouncedQuery('');
      setTechFilter('all');
      setActiveIndex(0);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    return searchCurriculum(debouncedQuery, {
      tech: techFilter === 'all' ? undefined : techFilter,
      limit: 14,
    });
  }, [debouncedQuery, techFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const target = results[activeIndex].lesson;
        navigate(buildLessonUrl(target.tech, target.id));
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, results, activeIndex, navigate, onClose]);

  if (!isOpen) return null;

  const techLabel = (t: TechType) =>
    t === 'html' ? 'HTML' : t === 'css' ? 'CSS' : 'JavaScript';
  const techColor = (t: TechType) =>
    t === 'html' ? 'text-[#e34c26]' : t === 'css' ? 'text-[#60a5fa]' : 'text-[#f7df1e]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universal Curriculum Search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="search-modal-panel w-full max-w-2xl overflow-hidden rounded-xl border border-[#1e293b] bg-[#0b0f19] shadow-2xl">
        {/* Search Input Row */}
        <div className="search-modal-header flex items-center gap-3 border-b border-[#1e293b] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-[#64ffda]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
            placeholder="Search HTML tags, CSS properties, or JS topics (e.g. flexbox, <form>, promise)..."
            aria-label="Search HTML, CSS, and JavaScript lessons"
            className="w-full bg-transparent text-sm text-[#f8fafc] placeholder-[#94a3b8] focus:outline-none"
          />
          {rawQuery && (
            <button
              type="button"
              onClick={() => {
                setRawQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="rounded-md p-1.5 text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#f8fafc]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#1e293b] px-2 py-1 font-mono text-xs text-[#94a3b8] hover:text-[#f8fafc]"
          >
            Esc
          </button>
        </div>

        {/* Technology Filter Tabs */}
        <div className="search-filter-bar flex items-center gap-2 border-b border-[#1e293b] bg-[#0d1117] px-4 py-2">
          {(['all', 'html', 'css', 'javascript'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTechFilter(t);
                setActiveIndex(0);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                techFilter === t
                  ? 'bg-[#64ffda] text-[#010409]'
                  : 'text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#f8fafc]'
              }`}
            >
              {t === 'all' ? 'All Technologies' : techLabel(t)}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-2" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#f8fafc]">
                No lessons matched &ldquo;{debouncedQuery}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#94a3b8]">
                Try searching for a tag like &lt;form&gt;, a CSS property like grid, or a JS topic like closures.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const { lesson, matchedIn } = item;
              const selected = idx === activeIndex;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    navigate(buildLessonUrl(lesson.tech, lesson.id));
                    onClose();
                  }}
                  className={`search-result flex w-full items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                    selected ? 'bg-[#0d1326] ring-1 ring-[#64ffda]/50' : 'hover:bg-[#0d1326]/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                      <span className={`font-mono font-semibold ${techColor(lesson.tech)}`}>
                        {techLabel(lesson.tech)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{lesson.categoryName}</span>
                      {debouncedQuery && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#64ffda]">Match: {matchedIn}</span>
                        </>
                      )}
                    </div>
                    <p className="mt-0.5 truncate font-display text-sm font-semibold text-[#f8fafc]">
                      <HighlightMatch text={lesson.title} query={debouncedQuery} />
                    </p>
                    <p className="truncate text-xs text-[#94a3b8]">
                      <HighlightMatch text={lesson.subtitle} query={debouncedQuery} />
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

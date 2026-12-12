import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Braces,
  CheckCircle2,
  Code2,
  FileText,
  Layers,
  Palette,
  Route,
  Search,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { HTML_CATEGORIES } from '../data/categories';
import { getLessonsByCategory, validateCurriculumIntegrity } from '../data/curriculumIndex';
import { buildCatalogUrl } from '../utils/router';

interface DashboardPageProps {
  navigate: (to: string) => void;
  onOpenSearch: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ navigate, onOpenSearch }) => {
  const { state } = useLearning();
  const integrity = useMemo(() => validateCurriculumIntegrity(), []);

  return (
    <div className="dashboard-page mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      {/* Header + Universal Search Bar */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#1e293b] pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#f8fafc]">
            Main Learning Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
            Access every HTML category, CSS reference, the 63-topic JavaScript hub, interactive CSS playgrounds, downloadable cheatsheets, and your personal progress space.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#1e293b] bg-[#0d1326] px-4 py-3 text-left text-sm text-[#94a3b8] transition-colors hover:border-[#64ffda] lg:w-96"
        >
          <span className="flex items-center gap-2.5">
            <Search className="h-4 w-4 text-[#64ffda]" aria-hidden="true" />
            <span>Search tags, CSS properties, JS...</span>
          </span>
          <kbd className="rounded border border-[#1e293b] bg-[#010409] px-1.5 py-0.5 font-mono text-xs text-[#f8fafc]">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Local Learning Summary Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card-surface flex items-center justify-between p-4">
          <div>
            <p className="text-xs text-[#94a3b8]">Completed Lessons</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#64ffda] tabular-nums">
              {state.completedIds.length} / {integrity.counts.total}
            </p>
          </div>
          <CheckCircle2 className="h-6 w-6 text-[#64ffda]" aria-hidden="true" />
        </div>

        <div className="card-surface flex items-center justify-between p-4">
          <div>
            <p className="text-xs text-[#94a3b8]">Bookmarked Topics</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#f8fafc] tabular-nums">
              {state.bookmarkedIds.length}
            </p>
          </div>
          <Bookmark className="h-6 w-6 text-[#6366f1]" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={() => navigate('/learning-space')}
          className="card-surface flex items-center justify-between p-4 text-left transition-colors hover:border-[#64ffda]"
        >
          <div>
            <p className="text-xs text-[#94a3b8]">Personal Learning Space</p>
            <p className="mt-1 text-sm font-semibold text-[#f8fafc]">
              Notes, History &amp; Backup →
            </p>
          </div>
          <BookOpen className="h-6 w-6 text-[#64ffda]" aria-hidden="true" />
        </button>
      </div>

      {/* Core Technology Hubs */}
      <section aria-labelledby="core-tracks-heading" className="mt-10">
        <h2 id="core-tracks-heading" className="font-display text-xl font-bold text-[#f8fafc]">
          Core Learning Hubs
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate('/html')}
            className="card-surface hub-card hub-card--html flex flex-col justify-between border-[#e34c26]/40 p-6 text-left transition-colors hover:border-[#e34c26]"
          >
            <div>
              <div className="flex items-center justify-between">
                <Code2 className="h-6 w-6 text-[#e34c26]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                  {integrity.counts.html} lessons
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#f8fafc]">HTML Learning System</h3>
              <p className="mt-1.5 text-sm text-[#94a3b8]">
                10 categories covering structure, text, links, lists, tables, forms, semantics, and media.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#e34c26]">
              Explore HTML <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/css')}
            className="card-surface hub-card hub-card--css flex flex-col justify-between border-[#264de4]/50 p-6 text-left transition-colors hover:border-[#60a5fa]"
          >
            <div>
              <div className="flex items-center justify-between">
                <Palette className="h-6 w-6 text-[#60a5fa]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                  {integrity.counts.css} lessons
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#f8fafc]">CSS Learning System</h3>
              <p className="mt-1.5 text-sm text-[#94a3b8]">
                11 categories covering Box Model, Flexbox, Grid, typography, effects, animations, and responsive CSS.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#60a5fa]">
              Explore CSS <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/javascript')}
            className="card-surface hub-card hub-card--js flex flex-col justify-between border-[#f7df1e]/40 p-6 text-left transition-colors hover:border-[#f7df1e]"
          >
            <div>
              <div className="flex items-center justify-between">
                <Braces className="h-6 w-6 text-[#f7df1e]" aria-hidden="true" />
                <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                  {integrity.counts.javascript} topics
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#f8fafc]">JavaScript Learning Hub</h3>
              <p className="mt-1.5 text-sm text-[#94a3b8]">
                Complete 63-topic curriculum across 10 categories with live console execution and progress tracking.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#f7df1e]">
              Explore JavaScript <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </section>

      {/* Direct HTML Categories Grid */}
      <section aria-labelledby="html-cat-heading" className="mt-10">
        <div className="flex items-center justify-between">
          <h2 id="html-cat-heading" className="font-display text-xl font-bold text-[#f8fafc]">
            HTML Reference Categories
          </h2>
          <button
            type="button"
            onClick={() => navigate('/html')}
            className="text-xs font-semibold text-[#e34c26] hover:underline"
          >
            View All →
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {HTML_CATEGORIES.map((cat) => {
            const count = getLessonsByCategory(cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(buildCatalogUrl('html', cat.id))}
                className="card-surface p-4 text-left transition-colors hover:border-[#e34c26]"
              >
                <p className="font-mono text-xs text-[#e34c26] tabular-nums">{count} lessons</p>
                <h3 className="mt-1 font-display text-sm font-bold text-[#f8fafc]">{cat.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#94a3b8]">{cat.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Playgrounds, Quizzes, Cheatsheets & Paths */}
      <section aria-labelledby="practice-heading" className="mt-10">
        <h2 id="practice-heading" className="font-display text-xl font-bold text-[#f8fafc]">
          Practice Labs, Quizzes &amp; Guides
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => navigate('/playgrounds')}
            className="card-surface p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <Layers className="h-5 w-5 text-[#60a5fa]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">Interactive CSS Playgrounds</h3>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Flexbox, CSS Grid, Box Model Inspector, and Effects sliders with CSS export.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/quizzes')}
            className="card-surface p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <CheckCircle2 className="h-5 w-5 text-[#64ffda]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">Interactive Quizzes</h3>
            <p className="mt-1 text-xs text-[#94a3b8]">
              {integrity.counts.quizzes} verified questions across HTML, CSS, and JavaScript with mistake explanations.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/cheatsheets')}
            className="card-surface p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <FileText className="h-5 w-5 text-[#e34c26]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">HTML Cheatsheets</h3>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Text, Form, Table, List, and Semantic/Media quick references + PDF downloads.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/paths')}
            className="card-surface p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <Route className="h-5 w-5 text-[#f7df1e]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">Structured Learning Paths</h3>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Follow guided beginner-to-intermediate roadmaps step by step.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};

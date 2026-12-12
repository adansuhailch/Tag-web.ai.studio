import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  CheckCircle2,
  Code2,
  FileText,
  Layers,
  Palette,
  Play,
  Route,
  Search,
  Terminal,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import {
  getLessonById,
  getLessonsByTech,
  searchCurriculum,
  validateCurriculumIntegrity,
} from '../data/curriculumIndex';
import { TechType } from '../types/curriculum';
import { buildCatalogUrl, buildLessonUrl } from '../utils/router';

interface HomeGatewayProps {
  navigate: (to: string) => void;
  onOpenSearch: () => void;
}

const TECH_CONFIG: Record<
  TechType,
  {
    name: string;
    role: string;
    description: string;
    accentHex: string;
    borderClass: string;
    textClass: string;
    highlightedIds: string[];
  }
> = {
  html: {
    name: 'HTML',
    role: 'Structure',
    description:
      'Learn how semantic tags, forms, tables, links, and media elements build the meaningful skeleton of every webpage.',
    accentHex: '#e34c26',
    borderClass: 'border-[#e34c26]/50 hover:border-[#e34c26]',
    textClass: 'text-[#e34c26]',
    highlightedIds: ['html-doctype', 'html-headings', 'html-a', 'html-form', 'html-table', 'html-header'],
  },
  css: {
    name: 'CSS',
    role: 'Styling and Design',
    description:
      'Master selectors, the Box Model, Flexbox, Grid, animations, and responsive layouts with interactive visual playgrounds.',
    accentHex: '#264de4',
    borderClass: 'border-[#264de4]/60 hover:border-[#60a5fa]',
    textClass: 'text-[#60a5fa]',
    highlightedIds: ['css-selectors', 'css-box-model', 'css-flexbox', 'css-grid', 'css-transition', 'css-media-queries'],
  },
  javascript: {
    name: 'JavaScript',
    role: 'Programming and Interactivity',
    description:
      'Explore all 63 JavaScript topics from variables and closures to DOM manipulation, events, async Fetch, and Browser APIs.',
    accentHex: '#f7df1e',
    borderClass: 'border-[#f7df1e]/50 hover:border-[#f7df1e]',
    textClass: 'text-[#f7df1e]',
    highlightedIds: ['js-variables', 'js-arrow-functions', 'js-array-map-filter', 'js-dom-select', 'js-event-delegation', 'js-async-await'],
  },
};

export const HomeGateway: React.FC<HomeGatewayProps> = ({ navigate, onOpenSearch }) => {
  const { state } = useLearning();
  const [selectedTech, setSelectedTech] = useState<TechType | null>(null);
  const [topicQuery, setTopicQuery] = useState('');

  const integrity = useMemo(() => validateCurriculumIntegrity(), []);
  const lastLesson = useMemo(() => {
    const first = state.recentlyViewed[0];
    return first ? getLessonById(first.id) : undefined;
  }, [state.recentlyViewed]);

  const stage2Topics = useMemo(() => {
    if (!selectedTech) return [];
    const trimmed = topicQuery.trim();
    if (trimmed) {
      return searchCurriculum(trimmed, { tech: selectedTech, limit: 8 }).map((r) => r.lesson);
    }
    const cfg = TECH_CONFIG[selectedTech];
    const highlighted = cfg.highlightedIds
      .map((id) => getLessonById(id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
    return highlighted.length > 0 ? highlighted : getLessonsByTech(selectedTech).slice(0, 6);
  }, [selectedTech, topicQuery]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      {/* Developer Console Gateway Hero */}
      <section aria-labelledby="gateway-title" className="card-surface card-hard-shadow gateway-shell overflow-hidden">
        {/* Console Window Header */}
        <div className="console-titlebar flex items-center justify-between border-b border-[#1e293b] bg-[#0b0f19] px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
            <Terminal className="h-4 w-4 text-[#64ffda]" aria-hidden="true" />
            <span className="font-mono font-medium text-[#f8fafc]">tag-web / workspace</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#94a3b8] tabular-nums">
            <span>{integrity.counts.total} Lessons</span>
            <span aria-hidden="true">·</span>
            <span>{integrity.counts.quizzes} Quizzes</span>
          </div>
        </div>

        {/* Main Console Body */}
        <div className="gateway-layout grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1
              id="gateway-title"
              className="gateway-title font-display text-3xl font-extrabold tracking-tight text-[#f8fafc] text-balance sm:text-5xl"
            >
              Learn HTML, CSS, and JavaScript inside an interactive developer workspace.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94a3b8]">
              Tag Web is a free, beginner-friendly coding platform by Hafiz Muhammad Adan. Read clear explanations, edit real code in CodeMirror, inspect CSS layouts visually, and verify understanding with instant quizzes—even offline.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#64ffda] px-5 py-2.5 text-sm font-bold text-[#010409] transition-opacity hover:opacity-90"
              >
                <span>Open Learning Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1e293b] bg-[#0d1117] px-4 py-2.5 text-sm font-medium text-[#f8fafc] transition-colors hover:border-[#64ffda]"
              >
                <Search className="h-4 w-4 text-[#64ffda]" aria-hidden="true" />
                <span>Search Any Topic</span>
              </button>
              {lastLesson && (
                <button
                  type="button"
                  onClick={() => navigate(buildLessonUrl(lastLesson.tech, lastLesson.id))}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#6366f1]/60 bg-[#0d1117] px-4 py-2.5 text-sm font-medium text-[#f8fafc] transition-colors hover:border-[#6366f1]"
                >
                  <Play className="h-4 w-4 text-[#6366f1]" aria-hidden="true" />
                  <span>Resume: {lastLesson.title}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Technical Ecosystem Panel */}
          <div className="lg:col-span-5">
            <div className="inventory-panel rounded-xl border border-[#1e293b] bg-[#010409] p-5 font-mono text-xs leading-6 text-[#94a3b8]">
              <div className="mb-3 flex items-center justify-between border-b border-[#1e293b] pb-2 text-[#f8fafc]">
                <span>Curriculum Inventory</span>
                <span className="text-[#64ffda]">Ready</span>
              </div>
              <div className="space-y-2 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#e34c26]">HTML Reference</span>
                  <span className="text-[#f8fafc]">{integrity.counts.html} lessons · 10 categories</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#60a5fa]">CSS Reference</span>
                  <span className="text-[#f8fafc]">{integrity.counts.css} lessons · 11 categories</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#f7df1e]">JavaScript Hub</span>
                  <span className="text-[#f8fafc]">{integrity.counts.javascript} topics · 10 categories</span>
                </div>
                <div className="flex justify-between">
                  <span>HTML PDF Cheatsheets</span>
                  <span className="text-[#f8fafc]">5 downloadable guides</span>
                </div>
                <div className="flex justify-between border-t border-[#1e293b] pt-2">
                  <span>Your Local Progress</span>
                  <span className="text-[#64ffda]">
                    {state.completedIds.length} / {integrity.counts.total} completed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing Information Bar (Zero-pill clean text bar) */}
      <section aria-label="Platform Highlights" className="platform-strip mt-6 rounded-xl border border-[#1e293b] bg-[#0d1117] px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#94a3b8] sm:text-sm">
          <span className="text-[#64ffda]">100% Free</span>
          <span aria-hidden="true">·</span>
          <span>No Sign-In Required</span>
          <span aria-hidden="true">·</span>
          <span>Interactive CodeMirror Playground</span>
          <span aria-hidden="true">·</span>
          <span>Visual CSS Labs</span>
          <span aria-hidden="true">·</span>
          <span>Offline PWA Support</span>
        </div>
      </section>

      {/* Two-Stage Guided Learning Navigator */}
      <section aria-labelledby="navigator-heading" className="mt-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 id="navigator-heading" className="font-display text-2xl font-bold text-[#f8fafc]">
              Guided Learning Navigator
            </h2>
            <p className="mt-1 text-sm text-[#94a3b8]">
              {selectedTech
                ? `Stage 2 — Choose a ${TECH_CONFIG[selectedTech].name} topic to launch directly in the interactive editor.`
                : 'Stage 1 — Pick a core web technology to explore highlighted lessons or search topics.'}
            </p>
          </div>
          {selectedTech && (
            <button
              type="button"
              onClick={() => {
                setSelectedTech(null);
                setTopicQuery('');
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#1e293b] bg-[#0d1326] px-3 py-2 text-xs font-medium text-[#f8fafc] transition-colors hover:border-[#64ffda]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Technologies</span>
            </button>
          )}
        </div>

        {/* Stage 1: Choose Technology */}
        {!selectedTech ? (
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <button
              type="button"
              onClick={() => setSelectedTech('html')}
              className={`card-surface tech-card tech-card--html group flex flex-col justify-between p-6 text-left transition-transform duration-150 hover:-translate-y-0.5 ${TECH_CONFIG.html.borderClass}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <Code2 className="h-7 w-7 text-[#e34c26]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                    {integrity.counts.html} lessons
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#f8fafc]">
                  HTML <span className="text-sm font-normal text-[#e34c26]">— Structure</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {TECH_CONFIG.html.description}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e34c26]">
                <span>Select HTML Topics</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedTech('css')}
              className={`card-surface tech-card tech-card--css group flex flex-col justify-between p-6 text-left transition-transform duration-150 hover:-translate-y-0.5 ${TECH_CONFIG.css.borderClass}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <Palette className="h-7 w-7 text-[#60a5fa]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                    {integrity.counts.css} lessons
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#f8fafc]">
                  CSS <span className="text-sm font-normal text-[#60a5fa]">— Styling and Design</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {TECH_CONFIG.css.description}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60a5fa]">
                <span>Select CSS Topics</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedTech('javascript')}
              className={`card-surface tech-card tech-card--js group flex flex-col justify-between p-6 text-left transition-transform duration-150 hover:-translate-y-0.5 ${TECH_CONFIG.javascript.borderClass}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <Braces className="h-7 w-7 text-[#f7df1e]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#94a3b8] tabular-nums">
                    {integrity.counts.javascript} topics
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#f8fafc]">
                  JavaScript <span className="text-sm font-normal text-[#f7df1e]">— Interactivity</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {TECH_CONFIG.javascript.description}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f7df1e]">
                <span>Select JavaScript Topics</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>
          </div>
        ) : (
          /* Stage 2: Choose a Topic */
          <div className="card-surface topic-panel mt-6 p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-[#1e293b] pb-5 md:flex-row md:items-center">
              <div>
                <h3 className={`font-display text-xl font-bold ${TECH_CONFIG[selectedTech].textClass}`}>
                  {TECH_CONFIG[selectedTech].name} — {TECH_CONFIG[selectedTech].role}
                </h3>
                <p className="mt-1 text-sm text-[#94a3b8]">
                  {TECH_CONFIG[selectedTech].description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate(buildCatalogUrl(selectedTech))}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#64ffda] px-4 py-2 text-xs font-bold text-[#010409] hover:opacity-90"
              >
                <span>Browse All {TECH_CONFIG[selectedTech].name} Topics</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="topic-search mt-5 flex items-center gap-3 rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5">
              <Search className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
              <input
                type="search"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={`Filter ${TECH_CONFIG[selectedTech].name} topics (e.g. ${
                  selectedTech === 'html' ? 'form, semantic, table' : selectedTech === 'css' ? 'flex, grid, shadow' : 'array, async, dom'
                })...`}
                aria-label={`Search ${TECH_CONFIG[selectedTech].name} topics`}
                className="w-full bg-transparent text-sm text-[#f8fafc] placeholder-[#94a3b8] focus:outline-none"
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stage2Topics.length === 0 ? (
                <p className="col-span-full py-6 text-center text-sm text-[#94a3b8]">
                  No topics matched &ldquo;{topicQuery}&rdquo;. Try clearing the filter or browse all topics.
                </p>
              ) : (
                stage2Topics.map((topic) => {
                  const done = state.completedIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => navigate(buildLessonUrl(topic.tech, topic.id))}
                      className="topic-card flex flex-col justify-between rounded-lg border border-[#1e293b] bg-[#0d1117] p-4 text-left transition-colors hover:border-[#64ffda]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#94a3b8]">
                          <span className="truncate">{topic.categoryName}</span>
                          {done && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#64ffda]" aria-label="Completed" />
                          )}
                        </div>
                        <p className="mt-1.5 font-display text-sm font-bold text-[#f8fafc]">
                          {topic.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs text-[#94a3b8]">
                          {topic.subtitle}
                        </p>
                      </div>
                      <span className="mt-3 text-xs font-medium text-[#64ffda]">
                        Open Lesson →
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </section>

      {/* Quick Tools Bento Strip */}
      <section aria-labelledby="tools-heading" className="mt-12">
        <h2 id="tools-heading" className="font-display text-xl font-bold text-[#f8fafc]">
          Interactive Workspaces &amp; Study Resources
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => navigate('/playgrounds')}
            className="card-surface tool-card p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <Layers className="h-5 w-5 text-[#60a5fa]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">CSS Playgrounds</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
              Live visual controls for Flexbox, Grid, Box Model, and Effects.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/quizzes')}
            className="card-surface tool-card p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <CheckCircle2 className="h-5 w-5 text-[#64ffda]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">Unified Quizzes</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
              Scored tests or explanation-first practice mode across HTML, CSS, and JS.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/cheatsheets')}
            className="card-surface tool-card p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <FileText className="h-5 w-5 text-[#e34c26]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">HTML Cheatsheets</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
              5 quick-reference guides with offline PDF downloads.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate('/paths')}
            className="card-surface tool-card p-5 text-left transition-colors hover:border-[#64ffda]"
          >
            <Route className="h-5 w-5 text-[#f7df1e]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#f8fafc]">Learning Paths</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
              Structured beginner-to-intermediate sequences for every track.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};

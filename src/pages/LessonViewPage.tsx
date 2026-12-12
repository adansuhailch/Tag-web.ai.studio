import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  Play,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  Wand2,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { getAdjacentLessons, getLessonById } from '../data/curriculumIndex';
import { buildCatalogUrl, buildLessonUrl } from '../utils/router';
import { CodeMirrorEditor } from '../components/CodeMirrorEditor';
import { SandboxedPreview } from '../components/SandboxedPreview';

interface LessonViewPageProps {
  lessonId: string;
  navigate: (to: string) => void;
}

function simpleFormatCode(raw: string): string {
  return raw
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .trim();
}

export const LessonViewPage: React.FC<LessonViewPageProps> = ({ lessonId, navigate }) => {
  const lesson = getLessonById(lessonId);
  const {
    state,
    markVisited,
    toggleCompleted,
    toggleBookmark,
    saveNote,
    toggleTypingSound,
    setIsEditingCode,
  } = useLearning();

  const [code, setCode] = useState(lesson?.codeExample ?? '');
  const [liveCode, setLiveCode] = useState(lesson?.codeExample ?? '');
  const [autoRun, setAutoRun] = useState(true);
  const [runNonce, setRunNonce] = useState(1);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // In-lesson quiz state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizError, setQuizError] = useState('');

  // Personal note draft
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  useEffect(() => {
    if (!lesson) return;
    markVisited(lesson.id);
    setCode(lesson.codeExample);
    setLiveCode(lesson.codeExample);
    setRunNonce((n) => n + 1);
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizError('');
    setNoteDraft(state.notes[lesson.id] || '');
    setNoteSavedFeedback(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  useEffect(() => {
    return () => setIsEditingCode(false);
  }, [setIsEditingCode]);

  useEffect(() => {
    if (!autoRun) return;
    const t = window.setTimeout(() => {
      setLiveCode(code);
      setRunNonce((n) => n + 1);
    }, 350);
    return () => window.clearTimeout(t);
  }, [code, autoRun]);

  const adjacent = useMemo(() => getAdjacentLessons(lessonId), [lessonId]);

  const relatedLessons = useMemo(() => {
    if (!lesson) return [];
    return lesson.relatedIds
      .map((id) => getLessonById(id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [lesson]);

  if (!lesson) {
    return (
      <div className="lesson-empty-state mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-[#f8fafc]">Lesson Not Found</h1>
        <p className="mt-2 text-sm text-[#94a3b8]">
          The requested topic ID (&ldquo;{lessonId}&rdquo;) does not exist in the curriculum.
        </p>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="mt-5 rounded-lg bg-[#64ffda] px-4 py-2 text-sm font-bold text-[#010409]"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const isCompleted = state.completedIds.includes(lesson.id);
  const isBookmarked = state.bookmarkedIds.includes(lesson.id);
  const techLabel =
    lesson.tech === 'html' ? 'HTML' : lesson.tech === 'css' ? 'CSS' : 'JavaScript';
  const techColor =
    lesson.tech === 'html'
      ? 'text-[#e34c26]'
      : lesson.tech === 'css'
      ? 'text-[#60a5fa]'
      : 'text-[#f7df1e]';

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyLessonUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption === null) {
      setQuizError('Please select an answer before checking.');
      return;
    }
    setQuizError('');
    setQuizSubmitted(true);
  };

  return (
    <div className="lesson-page mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="hover:text-[#64ffda]"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={buildCatalogUrl(lesson.tech)}
          onClick={(e) => {
            e.preventDefault();
            navigate(buildCatalogUrl(lesson.tech));
          }}
          className={`font-medium hover:underline ${techColor}`}
        >
          {techLabel}
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={buildCatalogUrl(lesson.tech, lesson.categoryId)}
          onClick={(e) => {
            e.preventDefault();
            navigate(buildCatalogUrl(lesson.tech, lesson.categoryId));
          }}
          className="hover:text-[#f8fafc]"
        >
          {lesson.categoryName}
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#f8fafc]">{lesson.title}</span>
      </nav>

      {/* Lesson Title & Action Header */}
      <header className="mt-4 flex flex-col justify-between gap-4 border-b border-[#1e293b] pb-6 lg:flex-row lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
            <span className={`font-mono font-semibold ${techColor}`}>{techLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{lesson.difficulty}</span>
            {lesson.browserSupport && (
              <>
                <span aria-hidden="true">·</span>
                <span>Support: {lesson.browserSupport}</span>
              </>
            )}
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#f8fafc] sm:text-3xl">
            {lesson.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#94a3b8] sm:text-base">{lesson.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'border-[#64ffda] bg-[#64ffda] text-[#010409]'
                : 'border-[#1e293b] bg-[#0d1326] text-[#f8fafc] hover:border-[#64ffda]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleBookmark(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isBookmarked
                ? 'border-[#6366f1] bg-[#6366f1]/20 text-[#f8fafc]'
                : 'border-[#1e293b] bg-[#0d1326] text-[#f8fafc] hover:border-[#6366f1]'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLessonUrl}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2 text-xs font-medium text-[#94a3b8] hover:border-[#64ffda] hover:text-[#f8fafc]"
          >
            {copiedUrl ? <Check className="h-4 w-4 text-[#64ffda]" /> : <Share2 className="h-4 w-4" />}
            <span>{copiedUrl ? 'Link Copied' : 'Copy URL'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace: Left Lesson Guide | Right Interactive CodeMirror + Preview */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Educational Content */}
        <article className="space-y-6 lg:col-span-5">
          <section className="card-surface p-5">
            <h2 className="font-display text-base font-bold text-[#64ffda]">Concept Explanation</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#f8fafc]">{lesson.explanation}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#94a3b8]">
              <strong className="text-[#f8fafc]">Purpose:</strong> {lesson.purpose}
            </p>
          </section>

          <section className="card-surface p-5">
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Syntax</h2>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-[#1e293b] bg-[#010409] p-3 font-mono text-xs text-[#64ffda]">
              <code>{lesson.syntax}</code>
            </pre>
            <p className="mt-3 text-xs text-[#94a3b8]">
              <strong className="text-[#f8fafc]">Expected Output:</strong> {lesson.expectedOutput}
            </p>
          </section>

          {lesson.attributesOrValues && lesson.attributesOrValues.length > 0 && (
            <section className="card-surface p-5">
              <h2 className="font-display text-base font-bold text-[#f8fafc]">
                {lesson.tech === 'css' ? 'Accepted Values & Key Options' : 'Key Attributes'}
              </h2>
              <div className="mt-3 space-y-3">
                {lesson.attributesOrValues.map((item) => (
                  <div key={item.name} className="border-b border-[#1e293b] pb-2.5 last:border-none last:pb-0">
                    <code className="font-mono text-xs font-semibold text-[#64ffda]">{item.name}</code>
                    <p className="mt-0.5 text-xs text-[#94a3b8]">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.executionSteps && lesson.executionSteps.length > 0 && (
            <section className="card-surface p-5">
              <h2 className="font-display text-base font-bold text-[#f8fafc]">Step-by-Step Execution</h2>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#94a3b8]">
                {lesson.executionSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          <section className="card-surface p-5 space-y-4">
            <div>
              <h2 className="font-display text-sm font-bold text-[#f8fafc]">Practical Use Cases</h2>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#94a3b8]">
                {lesson.useCases.map((uc, i) => (
                  <li key={i}>{uc}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-[#64ffda]">Important Tips</h2>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#94a3b8]">
                {lesson.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
            {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
              <div>
                <h2 className="font-display text-sm font-bold text-amber-300">Common Mistakes to Avoid</h2>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#94a3b8]">
                  {lesson.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {lesson.miniChallenge && (
            <section className="card-surface border-[#6366f1]/50 p-5">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-[#f7df1e]" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-[#f8fafc]">Mini Challenge</h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#f8fafc]">
                {lesson.miniChallenge.prompt}
              </p>
              <details className="mt-2.5 text-xs text-[#94a3b8]">
                <summary className="cursor-pointer font-medium text-[#64ffda]">Show Hint</summary>
                <p className="mt-1.5">{lesson.miniChallenge.hint}</p>
              </details>
            </section>
          )}
        </article>

        {/* Right: CodeMirror Editor, Live Preview, Notes & Knowledge Check */}
        <div className="space-y-6 lg:col-span-7">
          {/* Interactive Code Editor Card */}
          <section aria-label="Interactive Code Editor" className="card-surface overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] bg-[#0b0f19] px-4 py-2.5">
              <span className="font-mono text-xs font-semibold text-[#f8fafc]">
                CodeMirror Editor · {techLabel}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoRun((v) => !v)}
                  className={`rounded border px-2.5 py-1 text-xs font-medium ${
                    autoRun
                      ? 'border-[#64ffda]/60 text-[#64ffda]'
                      : 'border-[#1e293b] text-[#94a3b8]'
                  }`}
                >
                  Auto-Run: {autoRun ? 'On' : 'Off'}
                </button>

                <button
                  type="button"
                  onClick={toggleTypingSound}
                  aria-label="Toggle optional keyboard sound"
                  title="Optional keyboard sound"
                  className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2 py-1 text-xs text-[#94a3b8] hover:text-[#f8fafc]"
                >
                  {state.typingSoundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#64ffda]" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">Sound</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCode(simpleFormatCode(code))}
                  className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1 text-xs text-[#f8fafc] hover:border-[#64ffda]"
                >
                  <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Format</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1 text-xs text-[#f8fafc] hover:border-[#64ffda]"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-[#64ffda]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCode(lesson.codeExample);
                    setLiveCode(lesson.codeExample);
                    setRunNonce((n) => n + 1);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1 text-xs text-[#f8fafc] hover:border-[#e34c26]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLiveCode(code);
                    setRunNonce((n) => n + 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded bg-[#64ffda] px-3 py-1 text-xs font-bold text-[#010409] hover:opacity-90"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Run</span>
                </button>
              </div>
            </div>

            <div className="p-3">
              <CodeMirrorEditor
                value={code}
                onChange={setCode}
                tech={lesson.tech}
                typingSoundEnabled={state.typingSoundEnabled}
                onFocusChange={setIsEditingCode}
              />
            </div>

            <div className="border-t border-[#1e293b] p-3">
              <SandboxedPreview
                code={liveCode}
                tech={lesson.tech}
                runNonce={runNonce}
                onRefresh={() => {
                  setLiveCode(code);
                  setRunNonce((n) => n + 1);
                }}
              />
            </div>
          </section>

          {/* Knowledge Check Quiz Inside Lesson */}
          <section aria-label="Lesson Knowledge Check" className="card-surface p-5">
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Knowledge Check</h2>
            {!lesson.quiz ? (
              <p className="mt-2 text-xs text-[#94a3b8]">
                No standalone quiz question is attached to this topic yet. Try the full Unified Quiz Engine to test this category.
              </p>
            ) : (
              <form onSubmit={handleQuizSubmit} className="mt-3 space-y-3">
                <p className="text-sm font-medium text-[#f8fafc]">{lesson.quiz.question}</p>
                <div className="space-y-2">
                  {lesson.quiz.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === lesson.quiz!.correctIndex;
                    let borderStyle = 'border-[#1e293b] bg-[#0d1117]';
                    if (quizSubmitted) {
                      if (isCorrect) borderStyle = 'border-[#64ffda] bg-[#64ffda]/10';
                      else if (isPicked) borderStyle = 'border-red-400 bg-red-400/10';
                    } else if (isPicked) {
                      borderStyle = 'border-[#6366f1] bg-[#6366f1]/15';
                    }

                    return (
                      <label
                        key={idx}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-xs text-[#f8fafc] transition-colors ${borderStyle}`}
                      >
                        <input
                          type="radio"
                          name={`quiz-${lesson.id}`}
                          checked={isPicked}
                          disabled={quizSubmitted}
                          onChange={() => {
                            setSelectedOption(idx);
                            setQuizError('');
                          }}
                          className="accent-[#64ffda]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>

                {quizError && (
                  <p role="alert" className="text-xs font-medium text-amber-300">
                    {quizError}
                  </p>
                )}

                {quizSubmitted && (
                  <div
                    role="status"
                    className={`rounded-lg border p-3 text-xs ${
                      selectedOption === lesson.quiz.correctIndex
                        ? 'border-[#64ffda]/50 bg-[#64ffda]/10 text-[#f8fafc]'
                        : 'border-amber-400/50 bg-amber-400/10 text-[#f8fafc]'
                    }`}
                  >
                    <p className="font-bold">
                      {selectedOption === lesson.quiz.correctIndex
                        ? 'Correct!'
                        : 'Not quite right — here is why:'}
                    </p>
                    <p className="mt-1 text-[#cbd5e1]">{lesson.quiz.explanation}</p>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  {!quizSubmitted ? (
                    <button
                      type="submit"
                      className="rounded-lg bg-[#64ffda] px-4 py-2 text-xs font-bold text-[#010409] hover:opacity-90"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOption(null);
                        setQuizSubmitted(false);
                        setQuizError('');
                      }}
                      className="rounded-lg border border-[#1e293b] bg-[#0d1117] px-4 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
                    >
                      Try Again
                    </button>
                  )}
                </div>
              </form>
            )}
          </section>

          {/* Personal Notes (Saved Locally) */}
          <section aria-label="Personal Lesson Note" className="card-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#f8fafc]">Personal Study Note</h2>
              <span className="text-[11px] text-[#94a3b8]">Stored locally in your browser</span>
            </div>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => {
                setNoteDraft(e.target.value);
                setNoteSavedFeedback(false);
              }}
              placeholder="Write your own reminders, syntax tricks, or questions about this topic..."
              aria-label="Personal study note for this lesson"
              className="mt-2.5 w-full rounded-lg border border-[#1e293b] bg-[#010409] p-3 text-xs text-[#f8fafc] placeholder-[#64748b] focus:border-[#64ffda] focus:outline-none"
            />
            <div className="mt-2.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  saveNote(lesson.id, noteDraft);
                  setNoteSavedFeedback(true);
                  window.setTimeout(() => setNoteSavedFeedback(false), 2000);
                }}
                className="rounded-lg border border-[#64ffda]/60 px-3.5 py-1.5 text-xs font-semibold text-[#64ffda] hover:bg-[#64ffda] hover:text-[#010409]"
              >
                Save Note
              </button>
              {noteSavedFeedback && (
                <span role="status" className="text-xs text-[#64ffda]">
                  Note saved locally
                </span>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Related Lessons + Prev/Next Navigation */}
      {relatedLessons.length > 0 && (
        <section aria-label="Related Topics" className="mt-10 border-t border-[#1e293b] pt-6">
          <h2 className="font-display text-base font-bold text-[#f8fafc]">Related Topics</h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {relatedLessons.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate(buildLessonUrl(rel.tech, rel.id))}
                className="rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2 text-xs font-medium text-[#f8fafc] hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                {rel.title}
              </button>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Lesson Sequence Navigation"
        className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#1e293b] pt-6"
      >
        {adjacent.prev ? (
          <button
            type="button"
            onClick={() => navigate(buildLessonUrl(adjacent.prev!.tech, adjacent.prev!.id))}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1e293b] bg-[#0d1326] px-4 py-2.5 text-xs font-medium text-[#f8fafc] hover:border-[#64ffda]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous: {adjacent.prev.title}</span>
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => navigate(buildCatalogUrl(lesson.tech, lesson.categoryId))}
          className="text-xs font-medium text-[#94a3b8] hover:text-[#64ffda]"
        >
          Back to {lesson.categoryName}
        </button>

        {adjacent.next ? (
          <button
            type="button"
            onClick={() => navigate(buildLessonUrl(adjacent.next!.tech, adjacent.next!.id))}
            className="inline-flex items-center gap-2 rounded-lg bg-[#64ffda] px-4 py-2.5 text-xs font-bold text-[#010409] hover:opacity-90"
          >
            <span>Next: {adjacent.next.title}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
};

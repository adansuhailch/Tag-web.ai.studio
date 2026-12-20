import React, { useRef, useState } from 'react';
import HoldButton from '../components/HoldButton';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Play,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { getLessonById, validateCurriculumIntegrity } from '../data/curriculumIndex';
import { buildLessonUrl } from '../utils/router';

interface LearningSpacePageProps {
  navigate: (to: string) => void;
}

export const LearningSpacePage: React.FC<LearningSpacePageProps> = ({ navigate }) => {
  const {
    state,
    toggleBookmark,
    saveNote,
    exportData,
    importData,
    resetAllData,
  } = useLearning();
  const [confirmReset, setConfirmReset] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const integrity = validateCurriculumIntegrity();
  const lastLesson = state.recentlyViewed[0] ? getLessonById(state.recentlyViewed[0].id) : undefined;
  const noteEntries = Object.entries(state.notes).filter(([id]) => Boolean(getLessonById(id)));

  const handleExport = () => {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tag-web-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = importData(text);
      setImportStatus(
        ok
          ? { type: 'ok', text: 'Learning data imported successfully.' }
          : { type: 'err', text: 'Invalid backup file. Only valid Tag Web JSON exports are accepted.' }
      );
    } catch {
      setImportStatus({ type: 'err', text: 'Could not read the selected file.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="learning-space-page mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64ffda]">
            Account-Free Browser Storage
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">
            Personal Learning Space
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
            Your completed lessons, bookmarks, recently viewed history, and personal notes are saved privately in your browser&apos;s localStorage. Local data does not automatically sync across devices—use Export/Import below to transfer backups.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
          >
            <Download className="h-3.5 w-3.5 text-[#64ffda]" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
          >
            <Upload className="h-3.5 w-3.5 text-[#6366f1]" />
            <span>Import JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          {/* <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-red-300 hover:border-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button> */}
          <HoldButton
            doneLabel="Reset"
            backgroundColor="#0d1326"
            fillColor="#dc3745"
            textColor="#fca5a5"
            fillTextColor="#ffffff"
            size="md"
            radius={8}
            holdTime={1500}
            onTap={() => {}}
            onHold={() => setConfirmReset(true)}
          >
            Reset Progress
          </HoldButton>
        </div>
      </div>

      {importStatus && (
        <div
          role="status"
          className={`mt-4 rounded-lg border px-4 py-3 text-xs ${importStatus.type === 'ok'
            ? 'border-[#64ffda]/50 bg-[#64ffda]/10 text-[#64ffda]'
            : 'border-red-400/50 bg-red-400/10 text-red-300'
            }`}
        >
          {importStatus.text}
        </div>
      )}

      {/* Resume Learning Banner */}
      {lastLesson && (
        <div className="card-surface mt-6 flex flex-col justify-between gap-4 border-[#64ffda]/50 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs text-[#64ffda]">Resume Last Session</p>
            <h2 className="mt-1 font-display text-lg font-bold text-[#f8fafc]">{lastLesson.title}</h2>
            <p className="text-xs text-[#94a3b8]">
              {lastLesson.categoryName} · {lastLesson.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(buildLessonUrl(lastLesson.tech, lastLesson.id))}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#64ffda] px-4 py-2.5 text-xs font-bold text-[#010409]"
          >
            <Play className="h-4 w-4" />
            <span>Continue Lesson</span>
          </button>
        </div>
      )}

      {/* Summary Metrics */}
      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <div className="card-surface p-4">
          <span className="text-xs text-[#94a3b8]">Completed</span>
          <p className="mt-1 font-mono text-2xl font-bold text-[#64ffda] tabular-nums">
            {state.completedIds.length} / {integrity.counts.total}
          </p>
        </div>
        <div className="card-surface p-4">
          <span className="text-xs text-[#94a3b8]">Bookmarks</span>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f8fafc] tabular-nums">
            {state.bookmarkedIds.length}
          </p>
        </div>
        <div className="card-surface p-4">
          <span className="text-xs text-[#94a3b8]">Personal Notes</span>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f8fafc] tabular-nums">
            {noteEntries.length}
          </p>
        </div>
        <div className="card-surface p-4">
          <span className="text-xs text-[#94a3b8]">Quizzes Taken</span>
          <p className="mt-1 font-mono text-2xl font-bold text-[#f8fafc] tabular-nums">
            {state.quizHistory.length}
          </p>
        </div>
      </div>

      {/* Bookmarks & Recently Viewed */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-5">
          <div className="flex items-center gap-2 pb-3">
            <Bookmark className="h-4 w-4 text-[#6366f1]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Bookmarked Topics</h2>
          </div>
          {state.bookmarkedIds.length === 0 ? (
            <p className="py-6 text-xs text-[#94a3b8]">
              No bookmarks saved yet. Click Bookmark on any lesson card or lesson header to save it here.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {state.bookmarkedIds.map((id) => {
                const l = getLessonById(id);
                if (!l) return null;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#1e293b] bg-[#0d1117] px-3.5 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(buildLessonUrl(l.tech, l.id))}
                      className="min-w-0 text-left"
                    >
                      <p className="truncate text-sm font-semibold text-[#f8fafc] hover:text-[#64ffda]">
                        {l.title}
                      </p>
                      <p className="text-xs text-[#94a3b8]">{l.categoryName}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(id)}
                      className="shrink-0 text-xs text-[#94a3b8] hover:text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="card-surface p-5">
          <div className="flex items-center gap-2 pb-3">
            <Clock className="h-4 w-4 text-[#64ffda]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Recently Viewed</h2>
          </div>
          {state.recentlyViewed.length === 0 ? (
            <p className="py-6 text-xs text-[#94a3b8]">
              Lessons you open will appear here for quick access.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {state.recentlyViewed.slice(0, 8).map((item) => {
                const l = getLessonById(item.id);
                if (!l) return null;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(buildLessonUrl(l.tech, l.id))}
                    className="flex w-full items-center justify-between gap-3 rounded-lg border border-[#1e293b] bg-[#0d1117] px-3.5 py-2.5 text-left hover:border-[#64ffda]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#f8fafc]">{l.title}</p>
                      <p className="text-xs text-[#94a3b8]">{l.categoryName}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#94a3b8]" />
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Personal Notes & Completed Lessons */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-5">
          <div className="flex items-center gap-2 pb-3">
            <FileText className="h-4 w-4 text-[#f7df1e]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Saved Study Notes</h2>
          </div>
          {noteEntries.length === 0 ? (
            <p className="py-6 text-xs text-[#94a3b8]">
              Write personal notes inside any lesson view and they will appear here.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {noteEntries.map(([lessonId, noteText]) => {
                const l = getLessonById(lessonId);
                if (!l) return null;
                return (
                  <div
                    key={lessonId}
                    className="rounded-lg border border-[#1e293b] bg-[#0d1117] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigate(buildLessonUrl(l.tech, l.id))}
                        className="font-semibold text-[#64ffda] hover:underline"
                      >
                        {l.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => saveNote(lessonId, '')}
                        className="text-[#94a3b8] hover:text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-[#cbd5e1]">{noteText}</p>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="card-surface p-5">
          <div className="flex items-center gap-2 pb-3">
            <CheckCircle2 className="h-4 w-4 text-[#64ffda]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#f8fafc]">Completed Lessons</h2>
          </div>
          {state.completedIds.length === 0 ? (
            <p className="py-6 text-xs text-[#94a3b8]">
              Mark lessons complete inside any lesson page to track your mastery here.
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {state.completedIds.map((id) => {
                const l = getLessonById(id);
                if (!l) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(buildLessonUrl(l.tech, l.id))}
                    className="rounded-lg border border-[#64ffda]/40 bg-[#64ffda]/10 px-3 py-1.5 text-xs font-medium text-[#64ffda] hover:bg-[#64ffda]/20"
                  >
                    {l.title}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Confirmation Modal for Reset */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-sm rounded-xl border border-[#1e293b] bg-[#0d1326] p-6">
            <h2 id="reset-modal-title" className="font-display text-lg font-bold text-[#f8fafc]">
              Reset All Local Progress?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#94a3b8]">
              This will permanently clear your completed lessons, bookmarks, personal notes, and quiz history from this browser. Export a JSON backup first if you want to keep a copy.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#1e293b] px-4 py-2 text-xs font-semibold text-[#f8fafc]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-500 px-4 py-2 text-xs font-bold text-white"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

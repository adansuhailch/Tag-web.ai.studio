import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { getLessonById } from '../data/curriculumIndex';
import { LEARNING_PATHS } from '../data/learningPaths';
import { buildLessonUrl } from '../utils/router';

interface LearningPathsPageProps {
  navigate: (to: string) => void;
}

export const LearningPathsPage: React.FC<LearningPathsPageProps> = ({ navigate }) => {
  const { state } = useLearning();

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#1e293b] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64ffda]">
          Structured Beginner-to-Intermediate Pathways
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">
          Guided Learning Paths
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
          Follow an intentional sequence of real lessons from foundational concepts to practical mastery—without paywalls or artificial lockouts.
        </p>
      </div>

      <div className="mt-8 space-y-8">
        {LEARNING_PATHS.map((path) => {
          const allPathIds = path.steps.flatMap((s) => s.lessonIds);
          const doneCount = allPathIds.filter((id) => state.completedIds.includes(id)).length;
          const pct = allPathIds.length > 0 ? Math.round((doneCount / allPathIds.length) * 100) : 0;
          const accent =
            path.tech === 'html'
              ? 'text-[#e34c26]'
              : path.tech === 'css'
              ? 'text-[#60a5fa]'
              : 'text-[#f7df1e]';

          return (
            <section key={path.id} className="card-surface p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[#1e293b] pb-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className={`font-display text-xl font-bold ${accent}`}>{path.title}</h2>
                  <p className="mt-1 text-sm text-[#94a3b8]">{path.description}</p>
                </div>
                <div className="shrink-0 text-right tabular-nums">
                  <span className="font-mono text-sm font-bold text-[#f8fafc]">
                    {doneCount} / {allPathIds.length} lessons ({pct}%)
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {path.steps.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-lg border border-[#1e293b] bg-[#0d1117] p-4"
                  >
                    <h3 className="font-display text-sm font-bold text-[#f8fafc]">{step.title}</h3>
                    <p className="mt-1 text-xs text-[#94a3b8]">{step.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {step.lessonIds.map((lid) => {
                        const lesson = getLessonById(lid);
                        if (!lesson) return null;
                        const done = state.completedIds.includes(lid);
                        return (
                          <button
                            key={lid}
                            type="button"
                            onClick={() => navigate(buildLessonUrl(lesson.tech, lesson.id))}
                            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                              done
                                ? 'border-[#64ffda]/60 bg-[#64ffda]/10 text-[#64ffda]'
                                : 'border-[#1e293b] bg-[#010409] text-[#f8fafc] hover:border-[#64ffda]'
                            }`}
                          >
                            {done && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                            <span>{lesson.title}</span>
                            <ArrowRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

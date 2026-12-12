import React from 'react';
import { AlertTriangle, Search } from 'lucide-react';

interface NotFoundPageProps {
  path: string;
  missingLessonId?: string;
  navigate: (to: string) => void;
  onOpenSearch: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  path,
  missingLessonId,
  navigate,
  onOpenSearch,
}) => {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="card-surface p-8">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" aria-hidden="true" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-[#f8fafc]">
          {missingLessonId ? 'Topic Not Found' : 'Page Not Found'}
        </h1>
        <p className="mt-2 text-sm text-[#94a3b8]">
          {missingLessonId
            ? `No lesson with identifier "${missingLessonId}" exists in the Tag Web curriculum.`
            : `The path "${path}" could not be resolved.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="rounded-lg bg-[#64ffda] px-4 py-2 text-xs font-bold text-[#010409]"
          >
            Open Learning Dashboard
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e293b] bg-[#0d1117] px-4 py-2 text-xs font-semibold text-[#f8fafc] hover:border-[#64ffda]"
          >
            <Search className="h-3.5 w-3.5 text-[#64ffda]" />
            <span>Search Topics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

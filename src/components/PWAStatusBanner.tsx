import React from 'react';
import { RefreshCw, WifiOff, X } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { useOnlineStatus, useServiceWorkerStatus } from '../utils/pwa';

export const PWAStatusBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { needRefresh, dismissRefresh, applyUpdate } = useServiceWorkerStatus();
  const { isEditingCode } = useLearning();

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 right-4 z-40 flex flex-col items-start gap-2 sm:left-6 sm:right-auto">
      {!isOnline && (
        <div
          role="status"
          className="pointer-events-auto flex items-center gap-2.5 rounded-lg border border-amber-400/50 bg-[#0d1326] px-3.5 py-2 text-xs font-medium text-[#f8fafc] shadow-lg"
        >
          <WifiOff className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>
            Offline Mode — Cached lessons, code editor, quizzes, and local progress are active. External links &amp; contact form require internet.
          </span>
        </div>
      )}

      {needRefresh && (
        <div
          role="status"
          className="pointer-events-auto flex flex-wrap items-center gap-3 rounded-lg border border-[#64ffda]/60 bg-[#0d1326] px-4 py-2.5 text-xs text-[#f8fafc] shadow-lg"
        >
          <RefreshCw className="h-4 w-4 shrink-0 text-[#64ffda]" aria-hidden="true" />
          <span>
            {isEditingCode
              ? 'An app update is ready. Finish editing before reloading.'
              : 'A newer version of Tag Web is available.'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={applyUpdate}
              className="rounded-md bg-[#64ffda] px-2.5 py-1 font-semibold text-[#010409] hover:opacity-90"
            >
              Reload Safely
            </button>
            <button
              type="button"
              onClick={dismissRefresh}
              aria-label="Dismiss update notification"
              className="rounded-md p-1 text-[#94a3b8] hover:text-[#f8fafc]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

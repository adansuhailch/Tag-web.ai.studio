import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, Download, FileText, Search } from 'lucide-react';
import { CHEATSHEETS } from '../data/cheatsheets';
import { buildLessonUrl } from '../utils/router';

interface CheatsheetsPageProps {
  navigate: (to: string) => void;
}

export const CheatsheetsPage: React.FC<CheatsheetsPageProps> = ({ navigate }) => {
  const [activeId, setActiveId] = useState(CHEATSHEETS[0].id);
  const [filter, setFilter] = useState('');
  const [copiedSyntax, setCopiedSyntax] = useState<string | null>(null);

  const activeSheet = useMemo(
    () => CHEATSHEETS.find((s) => s.id === activeId) || CHEATSHEETS[0],
    [activeId]
  );

  const visibleEntries = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return activeSheet.entries;
    return activeSheet.entries.filter(
      (entry) =>
        entry.syntax.toLowerCase().includes(q) ||
        entry.purpose.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
    );
  }, [activeSheet, filter]);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSyntax(text);
      window.setTimeout(() => setCopiedSyntax(null), 1500);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#1e293b] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#e34c26]">
          5 Printable &amp; Offline-Ready References
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">
          HTML5 Cheatsheets
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
          Quickly scan essential HTML tags, copy examples, open full lessons, or download the offline PDF reference sheets.
        </p>

        {/* Sheet Selector Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CHEATSHEETS.map((sheet) => (
            <button
              key={sheet.id}
              type="button"
              onClick={() => {
                setActiveId(sheet.id);
                setFilter('');
              }}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                sheet.id === activeSheet.id
                  ? 'border-[#e34c26] bg-[#e34c26]/15 text-[#f8fafc]'
                  : 'border-[#1e293b] bg-[#0d1326] text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-[#e34c26]" aria-hidden="true" />
              <span>{sheet.title.replace(' Cheatsheet', '')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Cheatsheet Header & PDF Download */}
      <div className="card-surface mt-6 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1e293b] pb-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-[#f8fafc]">{activeSheet.title}</h2>
            <p className="mt-1 text-sm text-[#94a3b8]">{activeSheet.description}</p>
          </div>
          <a
            href={activeSheet.pdfUrl}
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#64ffda] px-4 py-2.5 text-xs font-bold text-[#010409] hover:opacity-90"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Search Filter */}
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#1e293b] bg-[#010409] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={`Filter ${activeSheet.title}...`}
            aria-label={`Filter ${activeSheet.title}`}
            className="w-full bg-transparent text-sm text-[#f8fafc] placeholder-[#94a3b8] focus:outline-none"
          />
        </div>

        {/* Responsive Entry List */}
        <div className="mt-5 space-y-3">
          {visibleEntries.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#94a3b8]">
              No entries matched &ldquo;{filter}&rdquo;.
            </p>
          ) : (
            visibleEntries.map((entry) => (
              <div
                key={entry.syntax}
                className="flex flex-col justify-between gap-3 rounded-lg border border-[#1e293b] bg-[#0d1117] p-4 md:flex-row md:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <code className="font-mono text-sm font-bold text-[#e34c26]">
                      {entry.syntax}
                    </code>
                    <span className="text-xs text-[#f8fafc]">{entry.purpose}</span>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded border border-[#1e293b] bg-[#010409] px-3 py-1.5 font-mono text-xs text-[#64ffda]">
                    <code>{entry.example}</code>
                  </pre>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(entry.example)}
                    className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1.5 text-xs text-[#f8fafc] hover:border-[#64ffda]"
                  >
                    {copiedSyntax === entry.example ? (
                      <Check className="h-3.5 w-3.5 text-[#64ffda]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedSyntax === entry.example ? 'Copied' : 'Copy'}</span>
                  </button>
                  {entry.lessonId && (
                    <button
                      type="button"
                      onClick={() => navigate(buildLessonUrl('html', entry.lessonId!))}
                      className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1.5 text-xs font-medium text-[#64ffda] hover:border-[#64ffda]"
                    >
                      <span>Lesson</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

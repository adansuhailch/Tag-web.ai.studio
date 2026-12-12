import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useOnlineStatus } from '../utils/pwa';

interface FooterProps {
  navigate: (to: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const isOnline = useOnlineStatus();

  const linkBtn = (to: string, label: string) => (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
      className="text-sm text-[#94a3b8] transition-colors hover:text-[#64ffda]"
    >
      {label}
    </a>
  );

  return (
    <footer className="site-footer mt-20 border-t border-[#1e293b] bg-[#0b0f19]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/tag-web-logo.svg"
                alt="Tag Web Logo"
                width={28}
                height={28}
                className="h-7 w-7"
              />
              <span className="font-display text-base font-bold text-[#f8fafc]">Tag Web</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
              Free, interactive HTML, CSS, and JavaScript learning console built for students and beginner developers.
            </p>
            <p className="mt-3 text-xs text-[#94a3b8]">
              {isOnline
                ? 'Online · Lessons, editor, playgrounds, quizzes, and PDFs are cacheable for offline study.'
                : 'Offline Mode · Cached lessons, code editor, quizzes, and saved progress remain available.'}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#f8fafc]">Curriculum</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('/dashboard', 'Learning Dashboard')}
              {linkBtn('/html', 'HTML Reference')}
              {linkBtn('/css', 'CSS Reference')}
              {linkBtn('/javascript', 'JavaScript Hub (63 Topics)')}
              {linkBtn('/paths', 'Learning Paths')}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#f8fafc]">Practice &amp; Tools</h3>
            <div className="mt-3 flex flex-col gap-2">
              {linkBtn('/playgrounds', 'CSS Playgrounds')}
              {linkBtn('/quizzes', 'Quizzes & Practice')}
              {linkBtn('/cheatsheets', 'HTML Cheatsheets (PDF)')}
              {linkBtn('/learning-space', 'Personal Learning Space')}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#f8fafc]">Ecosystem &amp; Support</h3>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href="https://amazing-color-picker.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#94a3b8] transition-colors hover:text-[#64ffda]"
              >
                <span>Color Lab</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/XwWbEyEVX9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#94a3b8] transition-colors hover:text-[#64ffda]"
              >
                <span>Discord Community</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://tag-web.is-cool.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#94a3b8] transition-colors hover:text-[#64ffda]"
              >
                <span>Official Website</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {linkBtn('/contact', 'Contact Us')}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1e293b] pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tag Web · Created by Hafiz Muhammad Adan</p>
          <p>100% Free · No Account Required · Offline Ready</p>
        </div>
      </div>
    </footer>
  );
};

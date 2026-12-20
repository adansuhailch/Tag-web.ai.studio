import { useEffect, useRef, useState } from 'react';
import BrandWebReveal from './BrandWebReveal';
import { Download, ExternalLink, Menu, Search, X } from 'lucide-react';
import { usePWAInstall } from '../utils/pwa';
import { AppRoute } from '../utils/router';

interface NavbarProps {
  route: AppRoute;
  navigate: (to: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ route, navigate, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const handleNav = (to: string) => {
    setMobileOpen(false);
    navigate(to);
  };

  const brandRevealTimerRef = useRef<number | null>(null);

  const clearBrandRevealTimer = () => {
    if (brandRevealTimerRef.current !== null) {
      window.clearTimeout(brandRevealTimerRef.current);
      brandRevealTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearBrandRevealTimer();
  }, []);

  const isDashboardActive =
    route.page === 'dashboard' ||
    route.page === 'catalog' ||
    route.page === 'lesson' ||
    route.page === 'playgrounds' ||
    route.page === 'quizzes' ||
    route.page === 'cheatsheets' ||
    route.page === 'paths' ||
    route.page === 'learning-space';

  const [brandRevealActive, setBrandRevealActive] = useState(false);
  const [brandRevealOrigin, setBrandRevealOrigin] = useState({ x: 0, y: 0 });
  const brandRevealLock = useRef(false);

  const launchBrandReveal = (element: HTMLElement) => {
    if (brandRevealLock.current) return;

    brandRevealLock.current = true;
    const rect = element.getBoundingClientRect();
    setBrandRevealOrigin({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    setBrandRevealActive(true);
  };

  const finishBrandReveal = () => {
    brandRevealLock.current = false;
    setBrandRevealActive(false);
  };

  return (
    <>
      <header className="site-header sticky top-0 z-40 border-b border-[#1e293b] bg-[#0b0f19]/95">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
          {/* Zone 1: Brand Mark + Wordmark (single line, no pills or subtext) */}
          <a
            href="/"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse') return;
              const target = event.currentTarget;
              clearBrandRevealTimer();
              brandRevealTimerRef.current = window.setTimeout(() => {
                launchBrandReveal(target);
              }, 500);
            }}
            onPointerLeave={clearBrandRevealTimer}
            onClick={(event) => {
              event.preventDefault();
              clearBrandRevealTimer();
              handleNav('/');
            }}
            className="brand-link flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight"
          >
            <img
              src="/assets/tag-web-logo.svg"
              alt="Tag Web Logo"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 logo-img"
            />
            <span className="font-display">Tag Web</span>
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav aria-label="Main Navigation" className="hidden items-center gap-6 md:flex">
            <a
              href="/dashboard"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/dashboard');
              }}
              className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors underline-offset-4 hover:underline ${isDashboardActive ? 'text-[#64ffda] underline' : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
            >
              Start Learning
            </a>
            <a
              href="https://amazing-color-picker.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-[#94a3b8] transition-colors hover:text-[#f8fafc] hover:underline underline-offset-4"
            >
              <span>Color Lab</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://discord.gg/XwWbEyEVX9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-[#94a3b8] transition-colors hover:text-[#f8fafc] hover:underline underline-offset-4"
            >
              <span>Community</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contact');
              }}
              className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors underline-offset-4 hover:underline ${route.page === 'contact' ? 'text-[#64ffda] underline' : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
            >
              Contact Us
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            {!isInstalled && (isInstallable || isIOS) && (
              <button
                type="button"
                onClick={() => (isInstallable ? void install() : setShowIOSModal(true))}
                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1e293b] bg-[#0d1326] px-3 py-2 text-xs font-medium text-[#f8fafc] transition-colors hover:border-[#64ffda] hover:text-[#64ffda]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Install App</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open Universal Search (Ctrl+K)"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#64ffda]/50 bg-[#0d1326] px-3.5 py-2 text-xs font-semibold text-[#64ffda] transition-colors hover:bg-[#64ffda] hover:text-[#010409]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
              <kbd className="hidden rounded border border-current/30 px-1 py-0.5 font-mono text-[10px] sm:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1e293b] bg-[#0d1326] text-[#f8fafc] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="mobile-nav border-t border-[#1e293b] bg-[#0b0f19] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleNav('/dashboard')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f8fafc] hover:bg-[#0d1326]"
              >
                Start Learning (Dashboard)
              </button>
              <button
                type="button"
                onClick={() => handleNav('/html')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#e34c26] hover:bg-[#0d1326]"
              >
                HTML Reference
              </button>
              <button
                type="button"
                onClick={() => handleNav('/css')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#60a5fa] hover:bg-[#0d1326]"
              >
                CSS Reference
              </button>
              <button
                type="button"
                onClick={() => handleNav('/javascript')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f7df1e] hover:bg-[#0d1326]"
              >
                JavaScript Hub
              </button>
              <button
                type="button"
                onClick={() => handleNav('/playgrounds')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f8fafc] hover:bg-[#0d1326]"
              >
                CSS Playgrounds
              </button>
              <button
                type="button"
                onClick={() => handleNav('/quizzes')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f8fafc] hover:bg-[#0d1326]"
              >
                Quizzes &amp; Practice
              </button>
              <button
                type="button"
                onClick={() => handleNav('/cheatsheets')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f8fafc] hover:bg-[#0d1326]"
              >
                HTML Cheatsheets
              </button>
              <button
                type="button"
                onClick={() => handleNav('/learning-space')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#64ffda] hover:bg-[#0d1326]"
              >
                Personal Learning Space
              </button>
              <a
                href="https://amazing-color-picker.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-[#94a3b8] hover:bg-[#0d1326] hover:text-[#f8fafc]"
              >
                <span>Color Lab</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="https://discord.gg/XwWbEyEVX9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-[#94a3b8] hover:bg-[#0d1326] hover:text-[#f8fafc]"
              >
                <span>Community (Discord)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => handleNav('/contact')}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-[#f8fafc] hover:bg-[#0d1326]"
              >
                Contact Us
              </button>
              {!isInstalled && (isInstallable || isIOS) && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    if (isInstallable) {
                      void install();
                    } else {
                      setShowIOSModal(true);
                    }
                  }}
                  className="mt-1 flex min-h-[44px] items-center gap-2 rounded-lg border border-[#64ffda]/50 px-3 text-left text-sm font-semibold text-[#64ffda]"
                >
                  <Download className="h-4 w-4" />
                  <span>Install Tag Web App</span>
                </button>
              )}
            </div>
          </nav>
        )}
      </header>
      {brandRevealActive && (
        <BrandWebReveal
          origin={brandRevealOrigin}
          onComplete={finishBrandReveal}
        />
      )}

      {/* iOS Safari Install Guide Modal */}
      {showIOSModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div className="w-full max-w-sm rounded-xl border border-[#1e293b] bg-[#0d1326] p-6 shadow-xl">
            <h2 id="ios-install-title" className="text-lg font-bold text-[#f8fafc]">
              Install Tag Web on iOS
            </h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#94a3b8]">
              <li>Tap the <strong className="text-[#f8fafc]">Share</strong> button in Safari&apos;s toolbar.</li>
              <li>Scroll down and tap <strong className="text-[#f8fafc]">Add to Home Screen</strong>.</li>
              <li>Tap <strong className="text-[#f8fafc]">Add</strong> to use Tag Web offline anytime.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="mt-5 w-full rounded-lg bg-[#64ffda] py-2.5 text-sm font-semibold text-[#010409] hover:opacity-90"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

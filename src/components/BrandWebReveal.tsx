import { useEffect, useState, type AnimationEvent, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import './brand-web-reveal.css';

type BrandWebRevealProps = {
  origin: { x: number; y: number };
  onComplete: () => void;
};

/**
 * Full-screen Tag Web brand reveal.
 * The overlay is portaled to document.body so it can cover the sticky header
 * and the rest of the page without being trapped by a parent stacking context.
 */
export default function BrandWebReveal({ origin, onComplete }: BrandWebRevealProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || typeof document === 'undefined') return null;

  const webStyle = {
    transformOrigin: `${origin.x}px ${origin.y}px`,
  } as CSSProperties;

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // Ignore animationend events bubbling from the SVG, logo, or backdrop.
    if (
      event.target === event.currentTarget &&
      event.animationName === 'brand-reveal-lifecycle'
    ) {
      onComplete();
    }
  };

  return createPortal(
    <div
      className="brand-web-reveal"
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="brand-reveal-backdrop" />
      <div className="brand-reveal-halo" />

      <svg
        className="brand-web-art"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        style={webStyle}
      >
        <g className="brand-web-radials">
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="720" y2="-90" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="930" y2="-48" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1160" y2="24" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1370" y2="175" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1530" y2="450" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1370" y2="725" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1160" y2="876" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="930" y2="948" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="720" y2="990" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="510" y2="948" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="280" y2="876" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="70" y2="725" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="-90" y2="450" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="70" y2="175" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="280" y2="24" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="510" y2="-48" />
        </g>

        <g className="brand-web-accent-radials">
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1160" y2="24" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1530" y2="450" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="1160" y2="876" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="720" y2="990" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="280" y2="876" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="-90" y2="450" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="280" y2="24" />
          <line pathLength="1" className="brand-web-thread" x1="720" y1="450" x2="720" y2="-90" />
        </g>

        <g className="brand-web-rings">
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="88" ry="55" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="164" ry="103" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="250" ry="157" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="350" ry="220" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="465" ry="292" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="590" ry="370" />
          <ellipse pathLength="1" className="brand-web-thread" cx="720" cy="450" rx="735" ry="462" />
        </g>

        <circle className="brand-web-center" cx="720" cy="450" r="7" />
      </svg>

      <div className="brand-reveal-logo-wrap">
        <span className="brand-reveal-overline">A WEB OF TECHNOLOGIES</span>
        <img
          className="brand-reveal-logo"
          src="/assets/tag-web-logo.svg"
          alt="Tag Web"
          width="220"
          height="218"
          draggable="false"
        />
      </div>
    </div>,
    document.body,
  );
}

import { LessonRecord } from '../types/curriculum';

export const HTML_LESSONS_EXTRA: LessonRecord[] = [
  // 8. Semantic HTML
  {
    id: 'html-header',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<header>',
    subtitle: 'Introductory banner or navigation header for a page or article',
    difficulty: 'Beginner',
    keywords: ['header', 'semantic', 'banner', 'landmark'],
    explanation:
      'The <header> element represents introductory content—typically a brand logo, heading, search bar, or navigation menu—at the top of the page or inside an <article> or <section>.',
    purpose: 'Identifies introductory page or section headers semantically.',
    syntax: '<header>\n  <h1>Tag Web</h1>\n  <nav>...</nav>\n</header>',
    codeExample: `<header style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; background:#0b0f19; border:1px solid #1e293b; border-radius:8px; color:#f8fafc; font-family:sans-serif;">
  <strong style="color:#64ffda;">Tag Web</strong>
  <nav style="display:flex; gap:14px;">
    <a href="#html" style="color:#f8fafc; text-decoration:none;">HTML</a>
    <a href="#css" style="color:#f8fafc; text-decoration:none;">CSS</a>
  </nav>
</header>`,
    expectedOutput: 'Renders a top header bar containing a brand mark and navigation links.',
    useCases: ['Site top header', 'Article title and author header'],
    tips: ['Do not nest a <header> inside another <header> or <footer>.'],
    commonMistakes: ['Confusing <header> with <head>.'],
    relatedIds: ['html-nav', 'html-main', 'html-footer'],
    quiz: {
      id: 'q-html-header',
      question: 'Can an <article> element have its own <header>?',
      options: [
        'Yes, <header> can introduce both the whole page and individual articles or sections',
        'No, only one <header> is allowed per document',
        'Only if <head> is omitted',
        'Only inside <footer>',
      ],
      correctIndex: 0,
      explanation: '<header> can be used for the top-level page banner and also inside <article> or <section> elements.',
    },
  },
  {
    id: 'html-main',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<main>',
    subtitle: 'Wraps the primary unique content of the page',
    difficulty: 'Beginner',
    keywords: ['main', 'landmark', 'accessibility', 'skip link'],
    explanation:
      'The <main> element holds the dominant content unique to the current page—excluding repeated headers, sidebars, and footers. Screen readers use <main> as the target for "Skip to content" links.',
    purpose: 'Defines the central content landmark for accessibility and structure.',
    syntax: '<main id="main-content">\n  <h1>Dashboard</h1>\n</main>',
    codeExample: `<div style="font-family:sans-serif; background:#010409; color:#f8fafc; padding:16px;">
  <header style="padding:10px; border-bottom:1px solid #1e293b; color:#94a3b8;">Site Header</header>
  <main style="padding:18px 10px;">
    <h1 style="margin:0 0 8px; color:#64ffda;">Primary Page Content</h1>
    <p style="margin:0;">Screen readers can jump straight to this &lt;main&gt; landmark.</p>
  </main>
</div>`,
    expectedOutput: 'Separates the page header from the primary <main> content area.',
    useCases: ['Every page layout between <header> and <footer>'],
    tips: ['A page should only have one visible <main> element at a time.'],
    commonMistakes: ['Putting repeated site navigation or footer copyright inside <main>.'],
    relatedIds: ['html-header', 'html-footer', 'html-article', 'html-section'],
    quiz: {
      id: 'q-html-main',
      question: 'How many visible <main> elements should a webpage contain?',
      options: ['One', 'One per article', 'Two (header and body)', 'None'],
      correctIndex: 0,
      explanation: 'There should only be one visible <main> landmark representing the dominant content of the page.',
    },
  },
  {
    id: 'html-article',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<article>',
    subtitle: 'Self-contained, independently distributable composition',
    difficulty: 'Beginner',
    keywords: ['article', 'post', 'card', 'semantic'],
    explanation:
      '<article> represents a self-contained unit of content that still makes sense on its own—such as a blog post, tutorial card, forum comment, or news story.',
    purpose: 'Encapsulates standalone, reusable content blocks.',
    syntax: '<article>\n  <h2>Understanding Flexbox</h2>\n  <p>...</p>\n</article>',
    codeExample: `<article style="font-family:sans-serif; padding:20px; background:#0d1326; border:1px solid #1e293b; border-radius:10px; color:#f8fafc;">
  <h2 style="margin:0 0 6px; color:#64ffda;">Why Semantic HTML Matters</h2>
  <p style="margin:0; color:#94a3b8; line-height:1.6;">Semantic elements describe meaning to both developers and assistive technologies.</p>
</article>`,
    expectedOutput: 'Renders a self-contained semantic article card.',
    useCases: ['Lesson articles, blog posts, product cards, user comments'],
    tips: ['Test whether an element fits <article> by asking: "Would this make sense syndicated in an RSS feed?"'],
    commonMistakes: ['Using <article> for a small utility wrapper where <div> is appropriate.'],
    relatedIds: ['html-section', 'html-aside', 'html-main'],
    quiz: {
      id: 'q-html-article',
      question: 'Which rule best determines when to use <article>?',
      options: [
        'The content is self-contained and makes sense independently',
        'The content sits at the bottom of the page',
        'The element contains only CSS rules',
        'The element is a generic styling box',
      ],
      correctIndex: 0,
      explanation: '<article> is for self-contained compositions like blog posts, news items, or standalone cards.',
    },
  },
  {
    id: 'html-section',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<section>',
    subtitle: 'Thematic grouping of related content, usually with a heading',
    difficulty: 'Beginner',
    keywords: ['section', 'grouping', 'heading', 'semantic'],
    explanation:
      '<section> groups thematically related content together—for example, "Features", "Curriculum Overview", or "FAQ". Unlike <div>, a <section> usually begins with its own heading (<h2>–<h6>).',
    purpose: 'Breaks a page or article into meaningful thematic chapters.',
    syntax: '<section aria-labelledby="features-heading">\n  <h2 id="features-heading">Features</h2>\n</section>',
    codeExample: `<section style="font-family:sans-serif; padding:20px; background:#0d1117; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">
  <h2 style="margin:0 0 8px; color:#64ffda;">Core Curriculum</h2>
  <p style="margin:0; color:#94a3b8;">This &lt;section&gt; groups related curriculum information under one heading.</p>
</section>`,
    expectedOutput: 'Displays a titled thematic section block.',
    useCases: ['Landing page feature bands', 'Chapters within a long lesson'],
    tips: ['If you only need a container for CSS styling or Flexbox layout, use <div> instead of <section>.'],
    commonMistakes: ['Replacing every <div> in a layout with <section> without headings.'],
    relatedIds: ['html-article', 'html-div', 'html-headings'],
    quiz: {
      id: 'q-html-section',
      question: 'When should you use <div> instead of <section>?',
      options: [
        'When the wrapper is purely for CSS layout or styling with no thematic heading',
        'Whenever you have a major chapter with an <h2>',
        'Inside <head>',
        'For navigation bars',
      ],
      correctIndex: 0,
      explanation: 'Use <div> as a generic layout container and reserve <section> for thematic groupings with a heading.',
    },
  },
  {
    id: 'html-aside',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<aside>',
    subtitle: 'Tangentially related sidebar, glossary, or supplementary callout',
    difficulty: 'Beginner',
    keywords: ['aside', 'sidebar', 'callout', 'complementary'],
    explanation:
      '<aside> represents content indirectly related to the surrounding material—such as a sidebar of related links, an author bio box, or a helpful note.',
    purpose: 'Separates supplementary notes or sidebars from the main flow.',
    syntax: '<aside>\n  <h3>Quick Tip</h3>\n  <p>...</p>\n</aside>',
    codeExample: `<div style="display:grid; grid-template-columns:2fr 1fr; gap:14px; font-family:sans-serif; color:#f8fafc;">
  <article style="padding:16px; background:#0d1117; border:1px solid #1e293b; border-radius:8px;">
    <h2 style="margin-top:0;">Main Lesson</h2>
    <p>Primary tutorial explanation goes here.</p>
  </article>
  <aside style="padding:16px; background:#0d1326; border:1px solid #64ffda; border-radius:8px;">
    <h3 style="margin-top:0; color:#64ffda;">Related Tip</h3>
    <p style="font-size:0.9rem; color:#94a3b8;">Sidebars use &lt;aside&gt;.</p>
  </aside>
</div>`,
    expectedOutput: 'Shows a two-column layout pairing a main article with a complementary <aside>.',
    useCases: ['Related links sidebars', 'Pro-tip callouts', 'Pull quotes'],
    tips: ['At top level, <aside> creates a "complementary" landmark for screen readers.'],
    commonMistakes: ['Putting primary page content inside <aside>.'],
    relatedIds: ['html-article', 'html-main', 'html-section'],
    quiz: {
      id: 'q-html-aside',
      question: 'What kind of content belongs inside <aside>?',
      options: [
        'Supplementary sidebars, related links, or tangential notes',
        'The main page title and hero',
        'The primary navigation bar',
        'Document metadata like <meta>',
      ],
      correctIndex: 0,
      explanation: '<aside> holds content tangentially related to the main content around it.',
    },
  },
  {
    id: 'html-footer',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<footer>',
    subtitle: 'Footer area containing copyright, author details, and site links',
    difficulty: 'Beginner',
    keywords: ['footer', 'copyright', 'links', 'landmark'],
    explanation:
      '<footer> defines footer metadata for the whole page or for a specific <article> or <section>—such as copyright notices, contact links, and sitemaps.',
    purpose: 'Provides closing attribution and secondary navigation links.',
    syntax: '<footer>\n  <p>© 2026 Tag Web · Hafiz Muhammad Adan</p>\n</footer>',
    codeExample: `<footer style="font-family:sans-serif; padding:18px 20px; background:#0b0f19; border:1px solid #1e293b; border-radius:8px; color:#94a3b8; display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
  <span>© 2026 Tag Web · Created by Hafiz Muhammad Adan</span>
  <a href="mailto:adansuhailch@gmail.com" style="color:#64ffda; text-decoration:none;">Contact</a>
</footer>`,
    expectedOutput: 'Renders a clean dark footer with attribution and a contact link.',
    useCases: ['Site-wide footer with copyright and legal/contact links', 'Article author bio footer'],
    tips: ['Top-level <footer> acts as a "contentinfo" landmark for screen readers.'],
    commonMistakes: ['Nesting <footer> inside <header> or inside another <footer>.'],
    relatedIds: ['html-header', 'html-main', 'html-nav'],
    quiz: {
      id: 'q-html-footer',
      question: 'Which landmark role does a top-level page <footer> provide to screen readers?',
      options: ['contentinfo', 'banner', 'navigation', 'search'],
      correctIndex: 0,
      explanation: 'A top-level <footer> maps to the ARIA contentinfo landmark.',
    },
  },
  {
    id: 'html-div',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<div>',
    subtitle: 'Generic block-level container for CSS layouts and grouping',
    difficulty: 'Beginner',
    keywords: ['div', 'container', 'layout', 'block'],
    explanation:
      '<div> (division) is a neutral block-level container with no semantic meaning. Use it whenever you need a wrapper for CSS Flexbox, Grid, or styling hooks and no semantic tag applies.',
    purpose: 'Groups elements purely for styling, layout, or JavaScript targeting.',
    syntax: '<div class="grid-container">\n  <div>Item 1</div>\n  <div>Item 2</div>\n</div>',
    codeExample: `<div style="display:flex; gap:12px; font-family:sans-serif;">
  <div style="flex:1; padding:16px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">Box A</div>
  <div style="flex:1; padding:16px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">Box B</div>
</div>`,
    expectedOutput: 'Arranges two equal-width card boxes side by side.',
    useCases: ['Flexbox and Grid wrappers', 'Card containers and modal backdrops'],
    tips: ['Prefer <header>, <nav>, <main>, <article>, <section>, or <button> whenever semantic meaning exists.'],
    commonMistakes: ['"Div soup"—using <div> for buttons, links, and headings instead of semantic tags.'],
    relatedIds: ['html-span', 'html-section', 'css-flexbox'],
    quiz: {
      id: 'q-html-div',
      question: 'When is <div> the best tag choice?',
      options: [
        'For pure CSS layout wrappers where no semantic HTML tag fits',
        'Instead of <button> for clickable actions',
        'Instead of <p> for paragraphs',
        'Instead of <h1> for page titles',
      ],
      correctIndex: 0,
      explanation: '<div> is ideal for layout grouping when no semantic landmark or interactive control is needed.',
    },
  },
  {
    id: 'html-figure',
    tech: 'html',
    categoryId: 'html-semantic',
    categoryName: 'Semantic HTML',
    title: '<figure> & <figcaption>',
    subtitle: 'Self-contained illustration, diagram, or code block with a caption',
    difficulty: 'Beginner',
    keywords: ['figure', 'figcaption', 'caption', 'diagram'],
    explanation:
      '<figure> wraps self-contained visual content (images, diagrams, charts, or code snippets) and pairs it with a descriptive <figcaption>.',
    purpose: 'Associates captions semantically with diagrams, photos, or examples.',
    syntax: '<figure>\n  <img src="..." alt="...">\n  <figcaption>Figure 1: Box Model</figcaption>\n</figure>',
    codeExample: `<figure style="margin:0; padding:16px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; font-family:sans-serif; color:#f8fafc;">
  <pre style="margin:0 0 10px; color:#64ffda;"><code>display: flex; justify-content: center;</code></pre>
  <figcaption style="font-size:0.875rem; color:#94a3b8;">Figure 1: Centering items along the main axis with Flexbox.</figcaption>
</figure>`,
    expectedOutput: 'Displays a code snippet paired with an explanatory caption.',
    useCases: ['Diagrams with captions', 'Photo galleries', 'Annotated code listings'],
    tips: ['<figcaption> must be either the first or last child inside <figure>.'],
    commonMistakes: ['Putting <figcaption> outside <figure>.'],
    relatedIds: ['html-img', 'html-article'],
    quiz: {
      id: 'q-html-figure',
      question: 'Where can <figcaption> be placed inside <figure>?',
      options: [
        'As the first or last child of <figure>',
        'Anywhere outside <figure>',
        'Inside <img>',
        'Only inside <footer>',
      ],
      correctIndex: 0,
      explanation: '<figcaption> can appear as either the first or last child inside its parent <figure>.',
    },
  },

  // 9. Media Elements
  {
    id: 'html-img',
    tech: 'html',
    categoryId: 'html-media',
    categoryName: 'Media Elements',
    title: '<img>',
    subtitle: 'Embeds images with accessible alt descriptions and lazy loading',
    difficulty: 'Beginner',
    keywords: ['img', 'image', 'alt', 'src', 'loading', 'lazy'],
    explanation:
      'The <img> void element displays raster or vector graphics on a page. Always include a meaningful alt attribute (or alt="" for purely decorative images) and width/height attributes to prevent layout shift.',
    purpose: 'Renders images accessibly and responsively.',
    syntax: '<img src="/assets/tag-web-logo.svg" alt="Tag Web Logo" width="96" height="96" loading="lazy">',
    attributesOrValues: [
      { name: 'src', description: 'Path or URL to the image file.', example: 'src="logo.svg"' },
      { name: 'alt', description: 'Text alternative read by screen readers and shown if the image fails to load.', example: 'alt="Diagram of CSS box model"' },
      { name: 'loading', description: '"lazy" defers offscreen image loading until the user scrolls near.', example: 'loading="lazy"' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc; display:flex; align-items:center; gap:16px;">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Crect width='72' height='72' rx='14' fill='%230b0f19' stroke='%2364ffda' stroke-width='2'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%2364ffda' font-family='monospace' font-size='22'%3E&lt;/&gt;%3C/text%3E%3C/svg%3E" alt="Tag Web code bracket badge" width="72" height="72">
  <div>
    <h3 style="margin:0 0 4px;">Accessible &lt;img&gt;</h3>
    <p style="margin:0; color:#94a3b8;">Includes explicit width, height, and descriptive alt text.</p>
  </div>
</div>`,
    expectedOutput: 'Renders a crisp SVG emblem next to its accessible explanation.',
    useCases: ['Logos, product photos, illustrations, diagrams'],
    tips: ['Always set width and height (or CSS aspect-ratio) so the page does not jump while images load.'],
    commonMistakes: ['Omitting the alt attribute, which leaves screen reader users without context.'],
    relatedIds: ['html-picture', 'html-figure', 'html-svg'],
    quiz: {
      id: 'q-html-img',
      question: 'What should you set the alt attribute to for a purely decorative image?',
      options: ['alt="" (an empty string)', 'Omit the alt attribute completely', 'alt="image.jpg"', 'alt="decorative"'],
      correctIndex: 0,
      explanation: 'Setting alt="" tells screen readers to skip decorative images cleanly rather than reading filenames.',
    },
  },
  {
    id: 'html-picture',
    tech: 'html',
    categoryId: 'html-media',
    categoryName: 'Media Elements',
    title: '<picture> & <source>',
    subtitle: 'Serves responsive image formats (AVIF/WebP) and viewport art direction',
    difficulty: 'Intermediate',
    keywords: ['picture', 'source', 'srcset', 'responsive images', 'webp'],
    explanation:
      '<picture> wraps one or more <source> options and a fallback <img>. The browser picks the first <source> whose media query or image type it supports.',
    purpose: 'Optimizes bandwidth and framing across screen sizes and modern formats.',
    syntax: '<picture>\n  <source srcset="hero.webp" type="image/webp">\n  <img src="hero.png" alt="Hero">\n</picture>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <picture>
    <source media="(min-width: 600px)" srcset="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='80'%3E%3Crect width='320' height='80' rx='8' fill='%230d1326' stroke='%2364ffda'/%3E%3Ctext x='160' y='46' fill='%2364ffda' font-family='sans-serif' font-size='15' text-anchor='middle'%3EWide Viewport Source (600px+)%3C/text%3E%3C/svg%3E">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' rx='8' fill='%230d1326' stroke='%23e34c26'/%3E%3Ctext x='110' y='46' fill='%23e34c26' font-family='sans-serif' font-size='14' text-anchor='middle'%3ECompact Fallback Image%3C/text%3E%3C/svg%3E" alt="Responsive picture demo">
  </picture>
</div>`,
    expectedOutput: 'Automatically switches the displayed SVG banner based on preview width.',
    useCases: ['Serving WebP/AVIF with PNG/JPEG fallback', 'Cropping banners differently on mobile vs desktop'],
    tips: ['Always include the fallback <img> inside <picture>—the <source> tags alone do not render anything.'],
    commonMistakes: ['Putting alt on <source> instead of the fallback <img>.'],
    relatedIds: ['html-img', 'html-figure'],
    quiz: {
      id: 'q-html-picture',
      question: 'Which element inside <picture> is mandatory and holds the alt attribute?',
      options: ['<img>', '<source>', '<fallback>', '<figcaption>'],
      correctIndex: 0,
      explanation: 'Every <picture> element must contain a fallback <img> element where alt and default styling apply.',
    },
  },
  {
    id: 'html-video-audio',
    tech: 'html',
    categoryId: 'html-media',
    categoryName: 'Media Elements',
    title: '<video>, <audio> & <track>',
    subtitle: 'Native browser playback for video, audio, and accessibility captions',
    difficulty: 'Intermediate',
    keywords: ['video', 'audio', 'track', 'controls', 'captions', 'media'],
    explanation:
      '<video> and <audio> embed multimedia directly in the browser without plugins. Use the controls attribute for native play/pause/volume UI, and <track kind="captions"> for WebVTT subtitles.',
    purpose: 'Provides native, accessible audio and video playback.',
    syntax: '<video controls width="400">\n  <source src="clip.mp4" type="video/mp4">\n  <track kind="captions" src="captions.vtt" srclang="en" label="English">\n</video>',
    attributesOrValues: [
      { name: 'controls', description: 'Displays native browser play, seek, and volume controls.', example: 'controls' },
      { name: 'muted / playsinline', description: 'Required by browsers if autoplay is used.', example: 'autoplay muted playsinline' },
      { name: 'poster', description: 'Thumbnail image shown before a video starts playing.', example: 'poster="thumb.jpg"' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <p style="margin-top:0;">Native <code>&lt;video&gt;</code> &amp; <code>&lt;audio&gt;</code> player interface:</p>
  <video controls width="320" style="border:1px solid #1e293b; border-radius:8px; background:#010409;">
    <track kind="captions" srclang="en" label="English">
    Your browser supports HTML5 video.
  </video>
</div>`,
    expectedOutput: 'Renders a native browser video player control shell.',
    useCases: ['Course video tutorials, podcasts, product demos'],
    tips: ['Always give users playback controls and avoid unexpected auto-playing sound.'],
    commonMistakes: ['Using autoplay without muted—modern browsers block unmuted autoplay.'],
    relatedIds: ['html-img', 'html-iframe'],
    quiz: {
      id: 'q-html-video-audio',
      question: 'Which child element attaches WebVTT subtitles or captions to a <video>?',
      options: ['<track>', '<caption >', '<subtitle>', '<meta>'],
      correctIndex: 0,
      explanation: '<track kind="captions" src="..."> provides timed captions or subtitles for <video> and <audio>.',
    },
  },
  {
    id: 'html-svg',
    tech: 'html',
    categoryId: 'html-media',
    categoryName: 'Media Elements',
    title: '<svg> & <canvas>',
    subtitle: 'Scalable vector graphics (SVG) and pixel-based drawing surfaces (Canvas)',
    difficulty: 'Intermediate',
    keywords: ['svg', 'canvas', 'vector', 'graphics', 'shapes'],
    explanation:
      '<svg> draws resolution-independent vector shapes (circles, paths, icons) that belong to the DOM and scale cleanly at any zoom. <canvas> provides a JavaScript-driven pixel buffer ideal for games and particle animations.',
    purpose: 'Renders crisp icons/diagrams (SVG) or high-FPS interactive graphics (Canvas).',
    syntax: '<svg width="100" height="100" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" fill="#64ffda" />\n</svg>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc; display:flex; gap:24px; align-items:center;">
  <svg width="110" height="110" viewBox="0 0 110 110" role="img" aria-label="SVG Triangle and Circle">
    <rect x="4" y="4" width="102" height="102" rx="14" fill="#0b0f19" stroke="#1e293b" stroke-width="2"/>
    <circle cx="55" cy="55" r="32" fill="none" stroke="#64ffda" stroke-width="4"/>
    <polygon points="55,30 78,72 32,72" fill="#6366f1"/>
  </svg>
  <p style="margin:0; color:#94a3b8;">Inline <code>&lt;svg&gt;</code> scales infinitely without pixelation and can be styled with CSS.</p>
</div>`,
    expectedOutput: 'Draws a sharp cyan circle and indigo triangle inside an SVG container.',
    useCases: ['Brand logos, UI icons, charts (<svg>)', '2D games and physics simulations (<canvas>)'],
    tips: ['Use <svg> for icons, logos, and diagrams; choose <canvas> when animating thousands of dynamic particles.'],
    commonMistakes: ['Omitting viewBox on <svg>, which prevents responsive scaling.'],
    relatedIds: ['html-img', 'html-figure'],
    quiz: {
      id: 'q-html-svg',
      question: 'Which attribute on <svg> defines the internal coordinate box so the graphic scales cleanly?',
      options: ['viewBox', 'aspect', 'scale', 'coords'],
      correctIndex: 0,
      explanation: 'viewBox="minX minY width height" lets the SVG scale smoothly inside any CSS width or height.',
    },
  },

  // 10. Other HTML5 Elements
  {
    id: 'html-details-summary',
    tech: 'html',
    categoryId: 'html-other',
    categoryName: 'Other HTML5 Elements',
    title: '<details> & <summary>',
    subtitle: 'Native zero-JavaScript expandable accordion disclosure widget',
    difficulty: 'Beginner',
    keywords: ['details', 'summary', 'accordion', 'toggle', 'disclosure'],
    explanation:
      '<details> creates a native interactive disclosure box that toggles open and closed when the user clicks its <summary> heading—with full keyboard accessibility built in.',
    purpose: 'Builds accessible FAQs, hints, and collapsible sections without JavaScript.',
    syntax: '<details>\n  <summary>Show Hint</summary>\n  <p>Use display: flex;</p>\n</details>',
    attributesOrValues: [
      { name: 'open', description: 'Boolean attribute that expands the <details> box initially.', example: '<details open>' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <details style="background:#0d1326; border:1px solid #1e293b; border-radius:8px; padding:12px 16px;">
    <summary style="cursor:pointer; font-weight:600; color:#64ffda;">Click to expand HTML5 FAQ</summary>
    <p style="margin:10px 0 0; color:#94a3b8;">This accordion works natively using &lt;details&gt; and &lt;summary&gt; with zero JavaScript!</p>
  </details>
</div>`,
    expectedOutput: 'Displays a clickable accordion that reveals hidden text on click.',
    useCases: ['FAQ answers, code hints, collapsible technical notes'],
    tips: ['Always place <summary> as the first child of <details>.'],
    commonMistakes: ['Writing custom JS click handlers for simple toggles when <details> works natively.'],
    relatedIds: ['html-dialog', 'html-section'],
    quiz: {
      id: 'q-html-details',
      question: 'Which child element acts as the clickable label for a <details> widget?',
      options: ['<summary>', '<legend>', '<caption>', '<title>'],
      correctIndex: 0,
      explanation: '<summary> provides the visible toggle heading for <details>.',
    },
  },
  {
    id: 'html-dialog',
    tech: 'html',
    categoryId: 'html-other',
    categoryName: 'Other HTML5 Elements',
    title: '<dialog>',
    subtitle: 'Native accessible modal and non-modal dialog box element',
    difficulty: 'Intermediate',
    keywords: ['dialog', 'modal', 'popup', 'showModal'],
    explanation:
      'The HTML5 <dialog> element provides built-in modal behavior via dialog.showModal() and dialog.close(), including Escape-key dismissal, focus trapping, and a ::backdrop pseudo-element.',
    purpose: 'Creates accessible confirmation dialogs and modals natively.',
    syntax: '<dialog id="dlg">\n  <p>Saved locally!</p>\n  <button onclick="dlg.close()">Close</button>\n</dialog>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <button onclick="document.getElementById('demo-dlg').showModal()" style="padding:8px 16px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Open Modal Dialog</button>
  <dialog id="demo-dlg" style="background:#0d1326; color:#f8fafc; border:1px solid #64ffda; border-radius:10px; padding:20px; max-width:300px;">
    <h3 style="margin-top:0; color:#64ffda;">Native &lt;dialog&gt;</h3>
    <p style="color:#94a3b8;">Press Escape or click Close to dismiss.</p>
    <button onclick="document.getElementById('demo-dlg').close()" style="padding:6px 14px; background:#6366f1; color:#fff; border:none; border-radius:6px; cursor:pointer;">Close</button>
  </dialog>
</div>`,
    expectedOutput: 'Clicking the button opens a centered native modal dialog with Escape-key support.',
    useCases: ['Confirmation prompts, keyboard shortcut guides, settings modals'],
    tips: ['Use .showModal() (not just the open attribute) when you want a real modal with backdrop and focus trapping.'],
    commonMistakes: ['Building fragile custom div modals without Escape handling or focus management.'],
    relatedIds: ['html-details-summary', 'html-button'],
    quiz: {
      id: 'q-html-dialog',
      question: 'Which JavaScript method opens a <dialog> as a true modal with backdrop and Escape support?',
      options: ['dialog.showModal()', 'dialog.open()', 'dialog.popup()', 'dialog.alert()'],
      correctIndex: 0,
      explanation: 'showModal() opens the <dialog> in the browser top layer with a ::backdrop and Escape dismissal.',
    },
  },
  {
    id: 'html-iframe',
    tech: 'html',
    categoryId: 'html-other',
    categoryName: 'Other HTML5 Elements',
    title: '<iframe>',
    subtitle: 'Embeds an isolated nested browsing context with sandbox security',
    difficulty: 'Intermediate',
    keywords: ['iframe', 'sandbox', 'embed', 'preview'],
    explanation:
      '<iframe> embeds another HTML page or live code preview inside the current page. Adding the sandbox attribute restricts scripts, forms, and origin access to keep your main app safe.',
    purpose: 'Safely isolates embedded content or live HTML/CSS/JS previews.',
    syntax: '<iframe title="Live Preview" sandbox="allow-scripts" srcdoc="<h1>Hello</h1>"></iframe>',
    attributesOrValues: [
      { name: 'sandbox', description: 'Applies strict security restrictions; grant only minimal permissions like allow-scripts.', example: 'sandbox="allow-scripts"' },
      { name: 'title', description: 'Required accessible label describing the embedded frame.', example: 'title="Interactive Output"' },
      { name: 'srcdoc', description: 'Inline HTML string rendered directly inside the iframe.', example: 'srcdoc="<p>Preview</p>"' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <p style="margin-top:0;">Sandboxed nested preview using <code>srcdoc</code>:</p>
  <iframe title="Sandboxed Demo" sandbox="" srcdoc="<body style='background:#0b0f19;color:#64ffda;font-family:sans-serif;padding:12px;'>Safely isolated &lt;iframe&gt; content!</body>" style="width:100%; height:70px; border:1px solid #1e293b; border-radius:8px;"></iframe>
</div>`,
    expectedOutput: 'Renders a miniature isolated iframe inside the preview.',
    useCases: ['Live code sandboxes (like Tag Web!), embedded maps, documentation demos'],
    tips: ['Never combine allow-scripts and allow-same-origin on untrusted user HTML, or the iframe can escape sandboxing!'],
    commonMistakes: ['Omitting title="..." on <iframe>, hurting screen reader navigation.'],
    relatedIds: ['html-script', 'html-video-audio'],
    quiz: {
      id: 'q-html-iframe',
      question: 'Why should you avoid combining allow-scripts and allow-same-origin in sandbox for untrusted code?',
      options: [
        'It allows the embedded script to remove its own sandbox restrictions',
        'It prevents CSS from loading inside the iframe',
        'It blocks srcdoc from rendering',
        'It disables keyboard scrolling',
      ],
      correctIndex: 0,
      explanation: 'With both allow-scripts and allow-same-origin, framed code from the same origin can access parent DOM and strip sandbox.',
    },
  },
  {
    id: 'html-template',
    tech: 'html',
    categoryId: 'html-other',
    categoryName: 'Other HTML5 Elements',
    title: '<template> & <output>',
    subtitle: 'Inert reusable DOM templates and calculation output elements',
    difficulty: 'Intermediate',
    keywords: ['template', 'output', 'dom', 'cloneNode'],
    explanation:
      '<template> stores HTML fragments that the browser parses but does not render until cloned with JavaScript. <output> semantically displays the result of a user calculation.',
    purpose: 'Holds reusable DOM blueprints and accessible calculation outputs.',
    syntax: '<template id="row-tpl"><li></li></template>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <form oninput="sum.value = Number(a.value) + Number(b.value)" style="display:flex; gap:8px; align-items:center;">
    <input name="a" type="number" value="4" style="width:60px; padding:6px; background:#0d1326; color:#f8fafc; border:1px solid #334155;"> +
    <input name="b" type="number" value="6" style="width:60px; padding:6px; background:#0d1326; color:#f8fafc; border:1px solid #334155;"> =
    <output name="sum" style="color:#64ffda; font-weight:700;">10</output>
  </form>
</div>`,
    expectedOutput: 'Updates the <output> element live whenever either number input changes.',
    useCases: ['Interactive calculators (<output>)', 'Client-side list row cloning (<template>)'],
    tips: ['Access the DocumentFragment inside a template via templateElement.content.cloneNode(true).'],
    commonMistakes: ['Expecting elements inside <template> to be visible without cloning them into the DOM.'],
    relatedIds: ['html-form', 'js-dom-create'],
    quiz: {
      id: 'q-html-template',
      question: 'What happens to HTML markup placed inside a <template> tag on initial page load?',
      options: [
        'It is parsed but stays hidden and inert until cloned via JavaScript',
        'It renders immediately with display: block',
        'It is deleted by the browser',
        'It automatically duplicates itself',
      ],
      correctIndex: 0,
      explanation: '<template> holds inert DOM markup that stays hidden until JavaScript clones and inserts it.',
    },
  },
];

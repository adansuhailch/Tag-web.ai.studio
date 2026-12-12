import { LessonRecord } from '../types/curriculum';

export const CSS_LESSONS: LessonRecord[] = [
  // 1. CSS Fundamentals
  {
    id: 'css-selectors',
    tech: 'css',
    categoryId: 'css-fundamentals',
    categoryName: 'CSS Fundamentals',
    title: 'Selectors & Specificity',
    subtitle: 'Targeting HTML elements with tag, class, ID, and attribute selectors',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['selector', 'class', 'id', 'specificity', 'cascade'],
    explanation:
      'CSS selectors match HTML elements so you can style them. Specificity determines which rule wins when multiple selectors target the same element: inline styles > #id > .class / [attr] / :pseudo > element.',
    purpose: 'Targets elements accurately while keeping stylesheets maintainable.',
    syntax: '.card { border: 1px solid #1e293b; }\n#hero { padding: 24px; }',
    attributesOrValues: [
      { name: 'element (p, h1)', description: 'Low specificity (0,0,1) — great for base typography.', example: 'p { line-height: 1.6; }' },
      { name: '.class', description: 'Medium specificity (0,1,0) — reusable styling components.', example: '.btn-primary { background: #64ffda; }' },
      { name: '#id', description: 'High specificity (1,0,0) — avoid overusing in CSS for easier overrides.', example: '#main-nav { ... }' },
    ],
    codeExample: `<style>
  body { background: #0d1117; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  p { color: #94a3b8; }
  .highlight { color: #64ffda; font-weight: 600; }
  p[data-note="warn"] { color: #f7df1e; }
</style>
<p>Base element selector</p>
<p class="highlight">Class selector (.highlight overrides p)</p>
<p data-note="warn">Attribute selector ([data-note="warn"])</p>`,
    expectedOutput: 'Shows three paragraphs styled according to selector specificity.',
    useCases: ['Component styling with classes', 'Base element typography defaults'],
    tips: ['Prefer .class selectors over #id selectors in CSS so styles stay easy to override and reuse.'],
    commonMistakes: ['Using !important everywhere instead of organizing selector specificity cleanly.'],
    relatedIds: ['css-variables', 'css-colors', 'css-pseudo'],
    quiz: {
      id: 'q-css-selectors',
      question: 'Which CSS selector has higher specificity: .card or #header?',
      options: ['#header (ID selector)', '.card (Class selector)', 'They are equal', 'Whichever comes first'],
      correctIndex: 0,
      explanation: 'ID selectors (#header) have specificity (1,0,0), which outranks class selectors (.card) at (0,1,0).',
    },
  },
  {
    id: 'css-variables',
    tech: 'css',
    categoryId: 'css-fundamentals',
    categoryName: 'CSS Fundamentals',
    title: 'CSS Custom Properties (--vars)',
    subtitle: 'Reusable design tokens for colors, spacing, and dynamic theming',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['var', 'custom properties', 'variables', 'tokens', 'root'],
    explanation:
      'CSS Custom Properties (defined with --name inside :root and read with var(--name)) store reusable colors, fonts, and spacing in one place.',
    purpose: 'Centralizes design tokens and enables effortless theming.',
    syntax: ':root { --accent: #64ffda; }\n.title { color: var(--accent); }',
    codeExample: `<style>
  :root {
    --bg: #0d1326;
    --accent: #64ffda;
    --border: #1e293b;
  }
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .token-card { background: var(--bg); border: 1px solid var(--border); padding: 16px; border-radius: 8px; }
  .token-card strong { color: var(--accent); }
</style>
<div class="token-card">Styled using <strong>CSS Custom Properties</strong>!</div>`,
    expectedOutput: 'Renders a themed card using CSS variables declared on :root.',
    useCases: ['Design systems, dark/light themes, consistent spacing scales'],
    tips: ['Provide a fallback inside var(): color: var(--accent, #64ffda);'],
    commonMistakes: ['Forgetting the double dash -- prefix when declaring a CSS custom property.'],
    relatedIds: ['css-selectors', 'css-colors'],
    quiz: {
      id: 'q-css-variables',
      question: 'How do you reference a CSS custom property named --brand-cyan?',
      options: ['var(--brand-cyan)', '$brand-cyan', 'prop(--brand-cyan)', '@brand-cyan'],
      correctIndex: 0,
      explanation: 'The CSS var() function reads custom properties, e.g., color: var(--brand-cyan);.',
    },
  },
  {
    id: 'css-colors',
    tech: 'css',
    categoryId: 'css-fundamentals',
    categoryName: 'CSS Fundamentals',
    title: 'color & Color Formats',
    subtitle: 'Hex, RGB/RGBA, HSL, and modern color transparency syntax',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['color', 'hex', 'rgb', 'hsl', 'contrast'],
    explanation:
      'The color property sets foreground text color. CSS supports hex (#64ffda), rgb(100 255 218 / 0.8), and intuitive hsl(hue, saturation, lightness) notation.',
    purpose: 'Applies readable, accessible colors to text and borders.',
    syntax: 'color: #64ffda;\ncolor: hsl(166 100% 70% / 0.9);',
    codeExample: `<style>
  body { background: #010409; font-family: sans-serif; padding: 20px; display: grid; gap: 8px; }
  .hex { color: #64ffda; }
  .rgb { color: rgb(96, 165, 250); }
  .hsl { color: hsl(53, 93%, 54%); }
</style>
<div class="hex">Hex: #64ffda (Tag Web Cyan)</div>
<div class="rgb">RGB: rgb(96, 165, 250) (CSS Blue)</div>
<div class="hsl">HSL: hsl(53, 93%, 54%) (JS Yellow)</div>`,
    expectedOutput: 'Displays three lines colored with Hex, RGB, and HSL syntax.',
    useCases: ['Text hierarchy, interactive states, accessible contrast'],
    tips: ['Aim for at least 4.5:1 contrast ratio between normal text and its background.'],
    commonMistakes: ['Placing muted gray text on a slightly darker gray background where contrast fails WCAG AA.'],
    relatedIds: ['css-variables', 'css-background'],
    quiz: {
      id: 'q-css-colors',
      question: 'Which CSS color format stands for Hue, Saturation, and Lightness?',
      options: ['hsl()', 'rgb()', 'hex', 'cmyk()'],
      correctIndex: 0,
      explanation: 'hsl(hue, saturation, lightness) lets you adjust lightness or darkness intuitively.',
    },
  },
  {
    id: 'css-pseudo',
    tech: 'css',
    categoryId: 'css-fundamentals',
    categoryName: 'CSS Fundamentals',
    title: 'Pseudo-Classes (:hover, :focus-visible)',
    subtitle: 'Styles interactive element states like hover, keyboard focus, and nth-child',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['hover', 'focus', 'focus-visible', 'nth-child', 'pseudo-class'],
    explanation:
      'Pseudo-classes match elements based on state or position—such as :hover (mouse over), :focus-visible (keyboard tab focus), :active (pressed), and :nth-child().',
    purpose: 'Creates responsive hover, focus, and structural states in pure CSS.',
    syntax: 'button:hover { background: #64ffda; }\nbutton:focus-visible { outline: 2px solid #64ffda; }',
    codeExample: `<style>
  body { background: #010409; font-family: sans-serif; padding: 24px; }
  .action-btn {
    padding: 10px 18px;
    background: #0d1326;
    color: #f8fafc;
    border: 1px solid #1e293b;
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.15s ease, border-color 0.15s ease;
  }
  .action-btn:hover { border-color: #64ffda; transform: translateY(-2px); }
  .action-btn:focus-visible { outline: 2px solid #64ffda; outline-offset: 2px; }
</style>
<button class="action-btn">Hover or Tab to Focus Me</button>`,
    expectedOutput: 'Renders a button that lifts and highlights in cyan on hover or keyboard focus.',
    useCases: ['Accessible focus outlines', 'Button hover/active feedback', 'Table zebra striping'],
    tips: ['Never remove :focus outline without replacing it with :focus-visible styling!'],
    commonMistakes: ['Writing outline: none without a visible keyboard focus replacement.'],
    relatedIds: ['css-selectors', 'css-transition'],
    quiz: {
      id: 'q-css-pseudo',
      question: 'Which pseudo-class applies focus styling specifically for keyboard navigation without distracting mouse clicks?',
      options: [':focus-visible', ':hover', ':active', ':visited'],
      correctIndex: 0,
      explanation: ':focus-visible displays focus rings when navigating via keyboard while avoiding unnecessary rings on mouse clicks.',
    },
  },

  // 2. Text and Fonts
  {
    id: 'css-font-family',
    tech: 'css',
    categoryId: 'css-text-fonts',
    categoryName: 'Text and Fonts',
    title: 'font-family & font-size',
    subtitle: 'Controls typeface stacks, fallback fonts, and responsive type scale',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['font-family', 'font-size', 'rem', 'clamp', 'typography'],
    explanation:
      'font-family defines an ordered fallback list of typefaces ending with a generic family (sans-serif, serif, monospace). font-size sets size using accessible rem units or fluid clamp().',
    purpose: 'Establishes clean typographic hierarchy and fallback safety.',
    syntax: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif;\nfont-size: clamp(1.25rem, 2.5vw, 2rem);',
    codeExample: `<style>
  body { background: #0d1117; color: #f8fafc; padding: 20px; }
  .heading { font-family: system-ui, sans-serif; font-size: clamp(1.4rem, 3vw, 2.2rem); margin: 0 0 8px; color: #64ffda; }
  .code-line { font-family: ui-monospace, monospace; font-size: 0.95rem; color: #cbd5e1; }
</style>
<h2 class="heading">Fluid Responsive Heading</h2>
<p class="code-line">font-family: ui-monospace, monospace;</p>`,
    expectedOutput: 'Renders a fluidly sized heading paired with monospace code text.',
    useCases: ['Responsive headings with clamp()', 'Clean font stacks with fallbacks'],
    tips: ['Prefer rem over px for body font-size so user browser font-size preferences work properly.'],
    commonMistakes: ['Listing a single custom font without a generic fallback like sans-serif or monospace.'],
    relatedIds: ['css-line-height', 'css-text-align'],
    quiz: {
      id: 'q-css-font',
      question: 'Why should font-size generally use rem instead of fixed px for body text?',
      options: [
        'rem respects the user’s browser accessibility font-size settings',
        'px is no longer valid in CSS3',
        'rem loads Google Fonts faster',
        'px cannot be used on headings',
      ],
      correctIndex: 0,
      explanation: 'rem scales relative to the root font size, honoring user zoom and browser font accessibility settings.',
    },
  },
  {
    id: 'css-line-height',
    tech: 'css',
    categoryId: 'css-text-fonts',
    categoryName: 'Text and Fonts',
    title: 'line-height, font-weight & letter-spacing',
    subtitle: 'Fine-tunes vertical line rhythm, weight contrast, and character tracking',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['line-height', 'font-weight', 'letter-spacing', 'readability'],
    explanation:
      'Unitless line-height (such as 1.6) scales proportionally with font-size for comfortable reading. font-weight controls boldness (400 regular, 600 semibold, 700 bold).',
    purpose: 'Improves legibility and visual hierarchy across dark and light UIs.',
    syntax: 'p { line-height: 1.65; font-weight: 400; }\nh1 { line-height: 1.15; letter-spacing: -0.02em; }',
    codeExample: `<style>
  body { background: #0d1117; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .tight { line-height: 1.05; color: #94a3b8; margin-bottom: 16px; }
  .airy { line-height: 1.7; font-weight: 500; color: #f8fafc; }
</style>
<p class="tight">Tight line-height (1.05): Lines feel cramped when reading multiple sentences in a dark interface.</p>
<p class="airy">Comfortable line-height (1.7): Generous vertical rhythm makes body text effortless to scan.</p>`,
    expectedOutput: 'Contrasts cramped 1.05 line-height against comfortable 1.7 line-height.',
    useCases: ['Readable lesson prose (1.5–1.75)', 'Tight display headlines (1.1–1.2)'],
    tips: ['Always use unitless numbers (e.g. 1.6) for line-height rather than fixed px values.'],
    commonMistakes: ['Setting line-height: 20px on a parent whose child has a 36px heading.'],
    relatedIds: ['css-font-family', 'css-text-align'],
    quiz: {
      id: 'q-css-line-height',
      question: 'Which line-height value is best practice for body prose so child elements scale naturally?',
      options: ['Unitless number like 1.6', 'Fixed 16px', 'Negative -1', 'auto-px'],
      correctIndex: 0,
      explanation: 'A unitless multiplier like 1.6 scales cleanly with each element’s own font-size.',
    },
  },
  {
    id: 'css-text-align',
    tech: 'css',
    categoryId: 'css-text-fonts',
    categoryName: 'Text and Fonts',
    title: 'text-align, text-decoration & text-wrap',
    subtitle: 'Text alignment, underline offsets, and balanced headline wrapping',
    difficulty: 'Beginner',
    browserSupport: 'Modern Baseline',
    keywords: ['text-align', 'text-decoration', 'text-wrap', 'balance'],
    explanation:
      'text-align aligns inline content (left, center, right, start, end). text-decoration controls underlines, and modern text-wrap: balance prevents awkward single-word orphan lines in headings.',
    purpose: 'Aligns inline text and creates balanced, clean headlines.',
    syntax: 'h1 { text-wrap: balance; }\na { text-decoration: underline; text-underline-offset: 4px; }',
    codeExample: `<style>
  body { background: #0d1117; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  h2 { max-width: 340px; text-wrap: balance; color: #64ffda; }
  a { color: #60a5fa; text-underline-offset: 4px; }
</style>
<h2>Balanced Headlines Prevent Awkward Trailing Words</h2>
<a href="#top">Link with crisp underline offset</a>`,
    expectedOutput: 'Shows a balanced multi-line heading and a link with clean underline spacing.',
    useCases: ['Hero headings with text-wrap: balance', 'Accessible underlined links'],
    tips: ['Use text-align: start instead of left when supporting right-to-left (RTL) languages.'],
    commonMistakes: ['Using text-align: justify on narrow columns, creating awkward "rivers" of whitespace.'],
    relatedIds: ['css-font-family', 'css-line-height'],
    quiz: {
      id: 'q-css-text-wrap',
      question: 'What does text-wrap: balance do on a multi-line heading?',
      options: [
        'Distributes words evenly across lines to avoid an isolated trailing word',
        'Centers all text vertically',
        'Converts text to uppercase',
        'Removes line breaks completely',
      ],
      correctIndex: 0,
      explanation: 'text-wrap: balance equalizes line lengths on short headings to avoid single-word orphan lines.',
    },
  },

  // 3. Box Model
  {
    id: 'css-box-model',
    tech: 'css',
    categoryId: 'css-box-model',
    categoryName: 'Box Model',
    title: 'Box Model (margin, border, padding)',
    subtitle: 'Understanding the four concentric layers around every HTML element',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['box model', 'margin', 'padding', 'border', 'content'],
    explanation:
      'Every HTML element renders as a rectangular box made of four layers from inside out: Content -> Padding (inner breathing room) -> Border (edge line) -> Margin (outer space separating neighbors).',
    purpose: 'Controls spacing inside and outside components accurately.',
    syntax: '.card {\n  padding: 16px;\n  border: 2px solid #64ffda;\n  margin: 20px;\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 16px; }
  .margin-wrap { background: rgba(247, 223, 30, 0.14); padding: 16px; border: 1px dashed #f7df1e; }
  .box {
    background: #0d1326;
    border: 4px solid #64ffda;
    padding: 20px;
    border-radius: 8px;
  }
</style>
<div class="margin-wrap">
  <div class="box">Content inside 20px padding + 4px border + outer margin</div>
</div>`,
    expectedOutput: 'Visualizes outer margin zone, solid cyan border, padding, and inner content.',
    useCases: ['Card spacing, button padding, section rhythm'],
    tips: ['Vertical margins between two stacked blocks collapse into the larger single margin unless using Flex or Grid gap.'],
    commonMistakes: ['Confusing padding (inside border) with margin (outside border).'],
    relatedIds: ['css-box-sizing', 'css-border-radius', 'css-dimensions'],
    quiz: {
      id: 'q-css-box-model',
      question: 'Which Box Model layer sits between the content and the border?',
      options: ['padding', 'margin', 'outline', 'gap'],
      correctIndex: 0,
      explanation: 'From inside out, the Box Model order is Content -> Padding -> Border -> Margin.',
    },
  },
  {
    id: 'css-box-sizing',
    tech: 'css',
    categoryId: 'css-box-model',
    categoryName: 'Box Model',
    title: 'box-sizing (border-box vs content-box)',
    subtitle: 'Controls whether width/height include padding and border',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['box-sizing', 'border-box', 'content-box', 'reset'],
    explanation:
      'By default (content-box), padding and border add extra size on top of width. Setting box-sizing: border-box makes width include content + padding + border—making layouts predictable.',
    purpose: 'Prevents unexpected overflow when adding padding or borders to fixed-width boxes.',
    syntax: '*, *::before, *::after {\n  box-sizing: border-box;\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; display: grid; gap: 12px; }
  .demo { width: 240px; padding: 20px; border: 4px solid #64ffda; background: #0d1326; }
  .content { box-sizing: content-box; border-color: #e34c26; }
  .border { box-sizing: border-box; }
</style>
<div class="demo content">content-box (actual width = 240 + 40 + 8 = 288px)</div>
<div class="demo border">border-box (actual width = exact 240px)</div>`,
    expectedOutput: 'Visually demonstrates why border-box keeps exact 240px total width while content-box expands to 288px.',
    useCases: ['Universal CSS reset at the top of stylesheets'],
    tips: ['Always include *, *::before, *::after { box-sizing: border-box; } in new projects.'],
    commonMistakes: ['Two 50% columns wrapping onto new lines because padding pushed them past 100% in content-box mode.'],
    relatedIds: ['css-box-model', 'css-dimensions'],
    quiz: {
      id: 'q-css-box-sizing',
      question: 'If an element has width: 200px, padding: 20px, border: 5px, and box-sizing: border-box, what is its total rendered width?',
      options: ['200px', '250px', '240px', '225px'],
      correctIndex: 0,
      explanation: 'With box-sizing: border-box, padding and border fit inside the declared 200px width.',
    },
  },
  {
    id: 'css-border-radius',
    tech: 'css',
    categoryId: 'css-box-model',
    categoryName: 'Box Model',
    title: 'border & border-radius',
    subtitle: 'Crisp borders, outlines, and harmonious corner curvature',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['border', 'border-radius', 'outline', 'corners'],
    explanation:
      'border draws a frame around an element’s padding edge. border-radius rounds the corners—or creates circles at 50%. Match nested inner corner radius via r_inner = r_outer - padding.',
    purpose: 'Frames cards, buttons, and circular avatars cleanly.',
    syntax: 'border: 1px solid #1e293b;\nborder-radius: 12px;',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; display:flex; gap:16px; align-items:center; }
  .outer { padding: 12px; border: 1px solid #1e293b; border-radius: 16px; background: #0d1117; }
  .inner { padding: 14px 20px; border: 1px solid #64ffda; border-radius: 8px; background: #0d1326; }
  .circle { width: 56px; height: 56px; border-radius: 50%; background: #6366f1; display:grid; place-items:center; font-weight:700; }
</style>
<div class="outer"><div class="inner">Nested Radius Math</div></div>
<div class="circle">TW</div>`,
    expectedOutput: 'Renders a nested card with concentric corners and a circular monogram badge.',
    useCases: ['Card containers, inputs, avatars, focus outlines'],
    tips: ['Use outline instead of border on hover if you do not want the layout to shift by 1–2px.'],
    commonMistakes: ['Giving nested inner boxes the exact same large border-radius as their outer parent.'],
    relatedIds: ['css-box-model', 'css-shadow'],
    quiz: {
      id: 'q-css-border-radius',
      question: 'Which CSS property draws a ring outside the border without taking up layout space?',
      options: ['outline', 'padding', 'margin', 'box-sizing'],
      correctIndex: 0,
      explanation: 'outline draws outside the border edge without altering box dimensions or shifting layout.',
    },
  },

  // 4. Dimensions and Sizing
  {
    id: 'css-dimensions',
    tech: 'css',
    categoryId: 'css-dimensions',
    categoryName: 'Dimensions and Sizing',
    title: 'width, max-width, height & aspect-ratio',
    subtitle: 'Responsive sizing constraints, viewport units, and fluid aspect ratios',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['width', 'max-width', 'min-height', 'vh', 'dvh', 'aspect-ratio'],
    explanation:
      'Setting max-width: 100% and a container max-width (e.g., 1200px) keeps layouts fluid on mobile without sprawling on wide monitors. aspect-ratio locks width-to-height proportions cleanly.',
    purpose: 'Builds fluid, overflow-free responsive containers and media.',
    syntax: '.container { width: min(100% - 2rem, 1200px); margin-inline: auto; }\n.video-box { aspect-ratio: 16 / 9; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .container { width: min(100%, 420px); margin-inline: auto; padding: 16px; background: #0d1326; border: 1px solid #1e293b; border-radius: 10px; }
  .media { margin-top: 10px; aspect-ratio: 16 / 9; background: #0b0f19; border: 1px solid #64ffda; border-radius: 6px; display: grid; place-items: center; color: #64ffda; }
</style>
<div class="container">
  <strong>Fluid Container (max 420px)</strong>
  <div class="media">16 / 9 Aspect Ratio Box</div>
</div>`,
    expectedOutput: 'Centers a fluid container containing a 16:9 proportioned media frame.',
    useCases: ['Centered page containers', 'Responsive video embeds and image cards'],
    tips: ['Use min-height: 100dvh instead of height: 100vh on full-screen mobile layouts so browser toolbars do not clip content.'],
    commonMistakes: ['Using fixed width: 900px on containers, causing horizontal scrollbars on phones.'],
    relatedIds: ['css-box-sizing', 'css-object-fit'],
    quiz: {
      id: 'q-css-dimensions',
      question: 'Why is max-width: 600px; width: 100%; better than fixed width: 600px; for responsive cards?',
      options: [
        'It shrinks smoothly on narrow mobile viewports instead of overflowing horizontally',
        'It makes the text bold',
        'It disables borders',
        'It forces the card to stay 600px wide on phones',
      ],
      correctIndex: 0,
      explanation: 'width: 100% with max-width caps desktop width while allowing the card to shrink cleanly on small screens.',
    },
  },
  {
    id: 'css-object-fit',
    tech: 'css',
    categoryId: 'css-dimensions',
    categoryName: 'Dimensions and Sizing',
    title: 'object-fit & object-position',
    subtitle: 'Prevents image stretching inside fixed-size frames',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['object-fit', 'cover', 'contain', 'images'],
    explanation:
      'When an image or video is given fixed width and height, object-fit: cover fills the box cleanly while preserving aspect ratio (cropping edges if needed), and object-fit: contain fits the entire image inside.',
    purpose: 'Keeps photos and avatars distortion-free.',
    syntax: 'img { width: 100%; height: 200px; object-fit: cover; object-position: center; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; display:flex; gap:16px; }
  .frame { width: 140px; height: 100px; border: 1px solid #64ffda; border-radius: 8px; overflow: hidden; background: #0d1326; }
  .cover { width: 100%; height: 100%; object-fit: cover; }
</style>
<div class="frame">
  <svg class="cover" viewBox="0 0 200 200"><rect width="200" height="200" fill="#0d1326"/><circle cx="100" cy="100" r="70" fill="#6366f1"/><circle cx="100" cy="100" r="35" fill="#64ffda"/></svg>
</div>`,
    expectedOutput: 'Fills a rectangular frame cleanly using object-fit: cover without stretching the circle.',
    useCases: ['Card thumbnails, hero banners, circular user avatars'],
    tips: ['Always pair fixed-dimension card images with object-fit: cover.'],
    commonMistakes: ['Setting both width and height on <img> without object-fit, squashing faces or logos.'],
    relatedIds: ['css-dimensions', 'html-img'],
    quiz: {
      id: 'q-css-object-fit',
      question: 'Which object-fit value fills the entire container without stretching the image?',
      options: ['cover', 'fill', 'stretch', 'fit'],
      correctIndex: 0,
      explanation: 'object-fit: cover fills the container while preserving the image aspect ratio.',
    },
  },

  // 5. Backgrounds
  {
    id: 'css-background',
    tech: 'css',
    categoryId: 'css-backgrounds',
    categoryName: 'Backgrounds',
    title: 'background, Gradients & Grid Patterns',
    subtitle: 'Solid fills, linear/radial gradients, and CSS technical grid textures',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['background', 'linear-gradient', 'radial-gradient', 'background-size'],
    explanation:
      'CSS backgrounds can layer solid colors, smooth linear-gradient() or radial-gradient() fills, and repeating geometric grid patterns—like Tag Web’s signature dark cyber grid.',
    purpose: 'Styles surfaces, accents, and subtle technical textures without extra image files.',
    syntax: 'background-image: linear-gradient(to right, #1e293b 1px, transparent 1px);\nbackground-size: 32px 32px;',
    codeExample: `<style>
  .cyber-panel {
    height: 150px;
    border-radius: 10px;
    border: 1px solid #1e293b;
    background-color: #010409;
    background-image:
      linear-gradient(to right, rgba(100,255,218,0.12) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(100,255,218,0.12) 1px, transparent 1px);
    background-size: 28px 28px;
    display: grid;
    place-items: center;
    color: #f8fafc;
    font-family: sans-serif;
  }
</style>
<div class="cyber-panel">Pure CSS Technical Grid Background</div>`,
    expectedOutput: 'Renders a dark cyber grid pattern built strictly with CSS gradients.',
    useCases: ['Hero backdrops, button gradients, technical surface grids'],
    tips: ['Always set a solid background-color fallback behind images or transparent gradients.'],
    commonMistakes: ['Overusing busy background gradients that lower text contrast.'],
    relatedIds: ['css-colors', 'css-shadow'],
    quiz: {
      id: 'q-css-background',
      question: 'Which property controls the tile dimensions of a repeating CSS background pattern?',
      options: ['background-size', 'background-clip', 'background-origin', 'background-repeat'],
      correctIndex: 0,
      explanation: 'background-size defines the width and height of each background tile.',
    },
  },

  // 6. Layout
  {
    id: 'css-display',
    tech: 'css',
    categoryId: 'css-layout',
    categoryName: 'Layout',
    title: 'display (block, inline, inline-block, none)',
    subtitle: 'Controls how an element flows and whether it creates a Flex or Grid context',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['display', 'block', 'inline', 'inline-block', 'none'],
    explanation:
      'display decides an element’s outer flow and inner layout mode: block takes full available width on a new line; inline flows with text and ignores width/height; inline-block flows inline while respecting width/height; flex and grid control children.',
    purpose: 'Defines document flow and activates modern layout modes.',
    syntax: '.badge { display: inline-block; }\n.hidden { display: none; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .blk { display: block; background: #0d1326; border: 1px solid #1e293b; padding: 8px; margin-bottom: 10px; }
  .ib { display: inline-block; background: #6366f1; padding: 6px 12px; border-radius: 6px; margin-right: 6px; }
</style>
<div class="blk">display: block (takes full width)</div>
<span class="ib">inline-block 1</span>
<span class="ib">inline-block 2</span>`,
    expectedOutput: 'Demonstrates a full-width block element above two inline-block buttons.',
    useCases: ['Switching links to inline-block buttons', 'Toggling visibility with display: none'],
    tips: ['display: none removes the element from layout and screen readers; visibility: hidden hides it visually while keeping its space.'],
    commonMistakes: ['Trying to set width or vertical margin on a default display: inline element like <span>.'],
    relatedIds: ['css-position', 'css-flexbox', 'css-grid'],
    quiz: {
      id: 'q-css-display',
      question: 'Which display value lets an element sit inline with text while still respecting width, height, and vertical padding?',
      options: ['inline-block', 'inline', 'block', 'contents'],
      correctIndex: 0,
      explanation: 'inline-block flows horizontally like inline text while honoring width, height, and margins/padding.',
    },
  },
  {
    id: 'css-position',
    tech: 'css',
    categoryId: 'css-layout',
    categoryName: 'Layout',
    title: 'position & z-index',
    subtitle: 'Relative, absolute, fixed, sticky positioning and stacking order',
    difficulty: 'Intermediate',
    browserSupport: 'Stable',
    keywords: ['position', 'relative', 'absolute', 'fixed', 'sticky', 'z-index'],
    explanation:
      'position: relative offsets an element from its normal spot and acts as an anchor for position: absolute children. sticky stays in flow until a scroll threshold, and fixed stays pinned to the viewport.',
    purpose: 'Positions overlays, sticky headers, badges, and floating controls.',
    syntax: '.parent { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; z-index: 10; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .card { position: relative; padding: 24px; background: #0d1326; border: 1px solid #1e293b; border-radius: 10px; }
  .corner-tag { position: absolute; top: 10px; right: 12px; font-size: 12px; color: #64ffda; font-family: monospace; }
</style>
<div class="card">
  <span class="corner-tag">TOP-RIGHT</span>
  <h3 style="margin:0 0 6px;">Positioned Card</h3>
  <p style="margin:0; color:#94a3b8;">The corner label is anchored to this relative parent.</p>
</div>`,
    expectedOutput: 'Pins a cyan label cleanly to the top-right corner of the parent card.',
    useCases: ['Sticky navigation bars', 'Close buttons inside modals', 'Notification overlays'],
    tips: ['z-index only works on positioned elements (not position: static) or Flex/Grid children.'],
    commonMistakes: ['Using position: absolute without setting position: relative on the parent container.'],
    relatedIds: ['css-display', 'css-overflow'],
    quiz: {
      id: 'q-css-position',
      question: 'To position an absolute child relative to its parent card instead of the page body, what should you set on the parent?',
      options: ['position: relative', 'position: static', 'z-index: 1', 'display: inline'],
      correctIndex: 0,
      explanation: 'Setting position: relative on the parent establishes the containing block for position: absolute children.',
    },
  },
  {
    id: 'css-overflow',
    tech: 'css',
    categoryId: 'css-layout',
    categoryName: 'Layout',
    title: 'overflow',
    subtitle: 'Handles content clipping, scrolling containers, and horizontal safety',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['overflow', 'overflow-x', 'scroll', 'auto', 'hidden'],
    explanation:
      'overflow controls what happens when content exceeds a box’s dimensions: visible (default), hidden (clips), auto (adds scrollbars only when needed), or scroll.',
    purpose: 'Prevents layout breakage from long code lines or wide tables.',
    syntax: '.code-box { overflow-x: auto; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .scroll-box { max-width: 300px; overflow-x: auto; background: #0b0f19; border: 1px solid #1e293b; padding: 12px; border-radius: 8px; white-space: nowrap; font-family: monospace; color: #64ffda; }
</style>
<div class="scroll-box">const longVariableName = "overflow-x: auto prevents this line from breaking mobile page width!";</div>`,
    expectedOutput: 'Renders a horizontally scrollable code box contained within 300px.',
    useCases: ['Scrollable code blocks and tables on mobile', 'Clipping rounded card images'],
    tips: ['Note: overflow: hidden on an ancestor can disable position: sticky—use overflow: clip instead when needed.'],
    commonMistakes: ['Applying overflow-x: hidden to hide layout bugs instead of fixing oversized widths.'],
    relatedIds: ['css-position', 'css-dimensions'],
    quiz: {
      id: 'q-css-overflow',
      question: 'Which overflow value adds scrollbars only when the content actually exceeds the container?',
      options: ['auto', 'scroll', 'hidden', 'visible'],
      correctIndex: 0,
      explanation: 'overflow: auto shows scrollbars only when content overflows, avoiding unnecessary scrollbar tracks.',
    },
  },

  // 7. Flexbox
  {
    id: 'css-flexbox',
    tech: 'css',
    categoryId: 'css-flexbox',
    categoryName: 'Flexbox',
    title: 'display: flex & flex-direction',
    subtitle: 'One-dimensional flexible row and column alignment containers',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['flex', 'flexbox', 'flex-direction', 'row', 'column', 'gap'],
    explanation:
      'Setting display: flex turns an element into a flex container, aligning direct children along a main axis (row horizontally, or column vertically) with clean spacing via gap.',
    purpose: 'Builds navigation bars, button rows, card layouts, and centered components.',
    syntax: '.row {\n  display: flex;\n  flex-direction: row;\n  gap: 12px;\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .flex-row { display: flex; gap: 12px; flex-wrap: wrap; }
  .item { flex: 1 1 120px; padding: 16px; background: #0d1326; border: 1px solid #64ffda; border-radius: 8px; text-align: center; }
</style>
<div class="flex-row">
  <div class="item">Flex 1</div>
  <div class="item">Flex 2</div>
  <div class="item">Flex 3</div>
</div>`,
    expectedOutput: 'Aligns three responsive equal-width flex cards in a row that wraps on narrow screens.',
    useCases: ['Top navbars, toolbars, responsive card strips'],
    tips: ['Use gap instead of margins between flex items so outer edges stay clean.'],
    commonMistakes: ['Forgetting flex-wrap: wrap on narrow screens, squishing items too tightly.'],
    relatedIds: ['css-justify-align', 'css-flex-grow', 'css-grid'],
    quiz: {
      id: 'q-css-flexbox',
      question: 'When flex-direction is set to column, which direction is the main axis?',
      options: ['Vertical (top to bottom)', 'Horizontal (left to right)', 'Diagonal', 'Z-axis'],
      correctIndex: 0,
      explanation: 'flex-direction: column makes the main axis vertical, and the cross axis horizontal.',
    },
  },
  {
    id: 'css-justify-align',
    tech: 'css',
    categoryId: 'css-flexbox',
    categoryName: 'Flexbox',
    title: 'justify-content & align-items',
    subtitle: 'Aligning flex items along the main axis and cross axis',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['justify-content', 'align-items', 'center', 'space-between'],
    explanation:
      'justify-content distributes space along the main axis (center, space-between, flex-start, flex-end). align-items aligns items across the perpendicular cross axis (stretch, center, flex-start).',
    purpose: 'Centers elements and spaces navbar items cleanly.',
    syntax: '.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .center-stage {
    height: 150px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #0d1117;
    border: 1px solid #1e293b;
    border-radius: 10px;
  }
  .pill { padding: 10px 18px; background: #64ffda; color: #010409; font-weight: 700; border-radius: 8px; }
</style>
<div class="center-stage"><div class="pill">Perfectly Centered</div></div>`,
    expectedOutput: 'Centers the cyan box both horizontally and vertically inside the stage.',
    useCases: ['Two-axis centering', 'Header logo-left / links-right spacing with space-between'],
    tips: ['Try the interactive Flexbox Playground in Tag Web to see axis alignment live!'],
    commonMistakes: ['Confusing justify-content (main axis) with align-items (cross axis).'],
    relatedIds: ['css-flexbox', 'css-flex-grow'],
    quiz: {
      id: 'q-css-justify-align',
      question: 'Which justify-content value pushes the first item to the start edge and last item to the end edge?',
      options: ['space-between', 'center', 'stretch', 'flex-start'],
      correctIndex: 0,
      explanation: 'space-between places the first and last items flush with the edges and distributes gaps evenly between items.',
    },
  },
  {
    id: 'css-flex-grow',
    tech: 'css',
    categoryId: 'css-flexbox',
    categoryName: 'Flexbox',
    title: 'flex-grow, flex-shrink & flex-wrap',
    subtitle: 'Controls how individual flex items expand, shrink, and wrap onto new lines',
    difficulty: 'Intermediate',
    browserSupport: 'Stable',
    keywords: ['flex-grow', 'flex-shrink', 'flex-basis', 'flex-wrap', 'flex: 1'],
    explanation:
      'The flex shorthand (flex: grow shrink basis) governs item sizing. flex: 1 lets items grow equally to fill leftover space, while flex-wrap: wrap wraps items cleanly onto new rows.',
    purpose: 'Creates adaptive split layouts and responsive grids.',
    syntax: '.sidebar { flex: 0 0 240px; }\n.main { flex: 1; }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .shell { display: flex; gap: 12px; }
  .side { flex: 0 0 110px; padding: 14px; background: #0b0f19; border: 1px solid #1e293b; border-radius: 8px; }
  .content { flex: 1; padding: 14px; background: #0d1326; border: 1px solid #64ffda; border-radius: 8px; }
</style>
<div class="shell">
  <aside class="side">Fixed 110px</aside>
  <main class="content">flex: 1 (takes remaining width)</main>
</div>`,
    expectedOutput: 'Renders a fixed sidebar next to a fluid flex: 1 main panel.',
    useCases: ['Sidebar + fluid main workspace layouts', 'Equal-width button groups'],
    tips: ['Add min-width: 0 on flex: 1 children if they contain long code blocks or truncating text.'],
    commonMistakes: ['Letting a long unbroken word stretch a flex: 1 column past the viewport because min-width defaults to auto.'],
    relatedIds: ['css-flexbox', 'css-justify-align'],
    quiz: {
      id: 'q-css-flex-grow',
      question: 'What does flex: 0 0 240px mean on a sidebar element?',
      options: [
        'Do not grow, do not shrink, stay at 240px basis',
        'Grow to 240% width',
        'Wrap onto 240 rows',
        'Hide the sidebar below 240px',
      ],
      correctIndex: 0,
      explanation: 'flex: 0 0 240px sets flex-grow: 0, flex-shrink: 0, and flex-basis: 240px.',
    },
  },

  // 8. Grid
  {
    id: 'css-grid',
    tech: 'css',
    categoryId: 'css-grid',
    categoryName: 'Grid',
    title: 'display: grid & grid-template-columns',
    subtitle: 'Two-dimensional row and column layout system using fr and repeat()',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['grid', 'grid-template-columns', 'fr', 'repeat', 'auto-fit', 'gap'],
    explanation:
      'CSS Grid excels at two-dimensional layouts with both rows and columns. Using repeat(auto-fit, minmax(180px, 1fr)) builds responsive card grids automatically without media queries.',
    purpose: 'Constructs structured page layouts, bento grids, and responsive card galleries.',
    syntax: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 16px;\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .bento {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .cell { padding: 18px; background: #0d1326; border: 1px solid #1e293b; border-radius: 8px; text-align: center; }
  .wide { grid-column: span 2; border-color: #64ffda; }
</style>
<div class="bento">
  <div class="cell wide">grid-column: span 2</div>
  <div class="cell">1fr</div>
  <div class="cell">1fr</div>
  <div class="cell">1fr</div>
  <div class="cell">1fr</div>
</div>`,
    expectedOutput: 'Displays a 3-column bento grid where the first cell spans two columns.',
    useCases: ['Dashboard card grids, page layouts, photo galleries'],
    tips: ['Use Grid for 2D rows+columns and Flexbox for 1D rows or navbars.'],
    commonMistakes: ['Using percentages like 33.33% with gap instead of 1fr, causing horizontal overflow.'],
    relatedIds: ['css-grid-areas', 'css-flexbox'],
    quiz: {
      id: 'q-css-grid',
      question: 'What does 1fr stand for in CSS Grid?',
      options: [
        'One fraction of the available free space',
        'One fixed rem unit',
        'One frame per second',
        'First row only',
      ],
      correctIndex: 0,
      explanation: 'The fr unit distributes remaining free space proportionally after gaps and fixed tracks are allocated.',
    },
  },
  {
    id: 'css-grid-areas',
    tech: 'css',
    categoryId: 'css-grid',
    categoryName: 'Grid',
    title: 'grid-template-areas & place-items',
    subtitle: 'Named visual ASCII grid templates and shorthand centering',
    difficulty: 'Intermediate',
    browserSupport: 'Stable',
    keywords: ['grid-template-areas', 'grid-area', 'place-items', 'justify-items'],
    explanation:
      'grid-template-areas lets you map out an entire page layout visually by naming regions (header, side, main, footer). place-items: center centers grid children in a single line.',
    purpose: 'Makes multi-region page layouts readable and easy to rearrange at breakpoints.',
    syntax: 'grid-template-areas:\n  "header header"\n  "nav main";',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 16px; }
  .layout {
    display: grid;
    grid-template-columns: 110px 1fr;
    grid-template-areas:
      "head head"
      "nav main";
    gap: 10px;
  }
  .box { padding: 14px; background: #0d1326; border: 1px solid #1e293b; border-radius: 8px; }
  .head { grid-area: head; border-color: #64ffda; }
  .nav { grid-area: nav; }
  .main { grid-area: main; }
</style>
<div class="layout">
  <div class="box head">Header (head)</div>
  <div class="box nav">Sidebar</div>
  <div class="box main">Main Content Area</div>
</div>`,
    expectedOutput: 'Renders a full-width header above a sidebar and main content grid.',
    useCases: ['Application shells, responsive page templates'],
    tips: ['Every row string in grid-template-areas must have the same number of columns.'],
    commonMistakes: ['Putting quotes around the grid-area name on child items (grid-area: head; not "head").'],
    relatedIds: ['css-grid', 'css-flexbox'],
    quiz: {
      id: 'q-css-grid-areas',
      question: 'Which shorthand property combines align-items and justify-items in CSS Grid?',
      options: ['place-items', 'center-items', 'grid-align', 'flex-center'],
      correctIndex: 0,
      explanation: 'place-items: center sets both align-items and justify-items to center.',
    },
  },

  // 9. Effects
  {
    id: 'css-shadow',
    tech: 'css',
    categoryId: 'css-effects',
    categoryName: 'Effects',
    title: 'box-shadow & opacity',
    subtitle: 'Crisp layered elevation shadows, hard retro shadows, and transparency',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['box-shadow', 'opacity', 'shadow', 'elevation'],
    explanation:
      'box-shadow adds depth beneath elements using X-offset, Y-offset, blur radius, spread, and color. Zero-blur shadows (e.g., 4px 4px 0 #0b0f19) create crisp retro developer-console depth.',
    purpose: 'Adds subtle depth, focus rings, and layered visual hierarchy.',
    syntax: 'box-shadow: 4px 4px 0 #1e293b, 0 12px 24px rgba(0, 0, 0, 0.4);',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 24px; display:flex; gap:20px; flex-wrap:wrap; }
  .hard { padding: 18px; background: #0d1326; border: 1px solid #64ffda; border-radius: 10px; box-shadow: 5px 5px 0 #1e293b; }
  .soft { padding: 18px; background: #0d1326; border: 1px solid #1e293b; border-radius: 10px; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.6); }
</style>
<div class="hard">Hard Console Shadow</div>
<div class="soft">Soft Ambient Shadow</div>`,
    expectedOutput: 'Compares a sharp retro hard shadow with a diffused ambient shadow.',
    useCases: ['Elevated cards, dropdowns, modals, focus highlights'],
    tips: ['Remember that opacity fades the entire element including text—use rgba() when you only want a translucent background.'],
    commonMistakes: ['Overusing bright neon shadows everywhere instead of crisp 1px borders and subtle depth.'],
    relatedIds: ['css-border-radius', 'css-filters'],
    quiz: {
      id: 'q-css-shadow',
      question: 'Which box-shadow parameter creates a sharp, crisp retro shadow with no soft edges?',
      options: ['Setting the blur radius (3rd value) to 0', 'Setting opacity to 0', 'Using inset', 'Increasing spread to 40px'],
      correctIndex: 0,
      explanation: 'Setting the blur radius to 0 (e.g., 4px 4px 0 #1e293b) produces a crisp, hard-edged shadow.',
    },
  },
  {
    id: 'css-filters',
    tech: 'css',
    categoryId: 'css-effects',
    categoryName: 'Effects',
    title: 'filter & backdrop-filter',
    subtitle: 'Blurring, contrast, grayscale, and frosted glass surfaces',
    difficulty: 'Intermediate',
    browserSupport: 'Stable',
    keywords: ['filter', 'backdrop-filter', 'blur', 'glassmorphism'],
    explanation:
      'filter applies graphical effects (blur, brightness, grayscale) to an element itself, while backdrop-filter blurs whatever sits behind a semi-transparent surface.',
    purpose: 'Adds visual polish to sticky headers, overlays, and image states.',
    syntax: '.glass-bar {\n  background: rgba(11, 15, 25, 0.8);\n  backdrop-filter: blur(10px);\n}',
    codeExample: `<style>
  body { background: linear-gradient(135deg, #0b0f19, #1e1b4b); color: #f8fafc; font-family: sans-serif; padding: 24px; }
  .frosted {
    padding: 20px;
    border-radius: 10px;
    border: 1px solid rgba(100,255,218,0.35);
    background: rgba(13, 19, 38, 0.65);
    backdrop-filter: blur(10px);
  }
</style>
<div class="frosted">Frosted surface using <code>backdrop-filter: blur(10px)</code></div>`,
    expectedOutput: 'Renders a translucent frosted card over an indigo gradient backdrop.',
    useCases: ['Sticky translucent navigation bars', 'Image hover grayscale-to-color transitions'],
    tips: ['Always pair backdrop-filter with a semi-transparent background so text contrast stays high even if blur is disabled.'],
    commonMistakes: ['Applying backdrop-filter on an opaque background where the blur behind it cannot be seen.'],
    relatedIds: ['css-shadow', 'css-background'],
    quiz: {
      id: 'q-css-filters',
      question: 'What is the difference between filter: blur(8px) and backdrop-filter: blur(8px)?',
      options: [
        'filter blurs the element itself; backdrop-filter blurs the content behind the element',
        'backdrop-filter only works on images',
        'filter only works on text',
        'They are identical aliases',
      ],
      correctIndex: 0,
      explanation: 'backdrop-filter applies effects to the area behind a translucent element rather than blurring the element’s own text.',
    },
  },

  // 10. Animations
  {
    id: 'css-transition',
    tech: 'css',
    categoryId: 'css-animations',
    categoryName: 'Animations',
    title: 'transition & transform',
    subtitle: 'Smooth GPU-accelerated hover transitions using transform and opacity',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['transition', 'transform', 'translate', 'scale', 'rotate'],
    explanation:
      'transition smoothly animates property changes over a set duration and easing curve. Animating transform and opacity runs on the GPU compositor without triggering expensive layout recalculations.',
    purpose: 'Adds responsive, snappy 150–200ms micro-interactions.',
    syntax: '.card {\n  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.card:hover { transform: translateY(-4px); }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 28px; }
  .hover-card {
    display: inline-block;
    padding: 18px 24px;
    background: #0d1326;
    border: 1px solid #1e293b;
    border-radius: 10px;
    cursor: pointer;
    transition: transform 0.18s ease, border-color 0.18s ease;
  }
  .hover-card:hover { transform: translateY(-4px) scale(1.02); border-color: #64ffda; }
</style>
<div class="hover-card">Hover to see smooth transform transition</div>`,
    expectedOutput: 'Smoothly lifts and highlights the card on hover.',
    useCases: ['Button presses, card hover elevations, drawer slides'],
    tips: ['Always animate transform and opacity instead of top/left/width/height for smooth 60fps motion.'],
    commonMistakes: ['Putting transition: all 1s on complex layouts, making interfaces feel sluggish.'],
    relatedIds: ['css-keyframes', 'css-pseudo'],
    quiz: {
      id: 'q-css-transition',
      question: 'Which two CSS properties are cheapest for browsers to animate smoothly at 60fps?',
      options: ['transform and opacity', 'width and height', 'margin and padding', 'top and left'],
      correctIndex: 0,
      explanation: 'transform and opacity can be handled on the compositor thread without triggering layout or repaint.',
    },
  },
  {
    id: 'css-keyframes',
    tech: 'css',
    categoryId: 'css-animations',
    categoryName: 'Animations',
    title: '@keyframes & animation',
    subtitle: 'Multi-step animations with reduced-motion accessibility support',
    difficulty: 'Intermediate',
    browserSupport: 'Stable',
    keywords: ['keyframes', 'animation', 'prefers-reduced-motion'],
    explanation:
      '@keyframes defines animation stages (from/to or 0%–100%), and animation plays them on an element. Always respect @media (prefers-reduced-motion: reduce) for vestibular accessibility.',
    purpose: 'Creates multi-step entrances, spinners, and subtle motion.',
    syntax: '@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 24px; }
  @keyframes pulseBorder {
    0%, 100% { border-color: #1e293b; }
    50% { border-color: #64ffda; }
  }
  .animated-box {
    padding: 18px;
    background: #0d1326;
    border: 2px solid #1e293b;
    border-radius: 10px;
    animation: pulseBorder 2.4s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .animated-box { animation: none; border-color: #64ffda; }
  }
</style>
<div class="animated-box">Accessible @keyframes animation with reduced-motion media query</div>`,
    expectedOutput: 'Gently animates the border highlight unless prefers-reduced-motion is enabled.',
    useCases: ['Loading spinners, entrance animations, subtle attention cues'],
    tips: ['Always include a @media (prefers-reduced-motion: reduce) rule to disable or soften continuous animations.'],
    commonMistakes: ['Running infinite jarring motion without respecting prefers-reduced-motion.'],
    relatedIds: ['css-transition', 'css-media-queries'],
    quiz: {
      id: 'q-css-keyframes',
      question: 'Which CSS media feature detects if a user requested minimal animations in their OS settings?',
      options: ['prefers-reduced-motion', 'reduced-animation', 'no-motion', 'accessibility-motion'],
      correctIndex: 0,
      explanation: '@media (prefers-reduced-motion: reduce) lets stylesheets turn off or simplify motion for sensitive users.',
    },
  },

  // 11. Additional CSS Properties
  {
    id: 'css-media-queries',
    tech: 'css',
    categoryId: 'css-additional',
    categoryName: 'Additional CSS Properties',
    title: '@media Queries & Responsive Design',
    subtitle: 'Adapts layouts cleanly across mobile, tablet, and desktop breakpoints',
    difficulty: 'Beginner',
    browserSupport: 'Stable',
    keywords: ['media query', 'responsive', 'mobile-first', 'breakpoint', 'container'],
    explanation:
      '@media queries apply CSS rules conditionally based on viewport width or user preferences. A mobile-first workflow writes base mobile styles first and enhances wider screens with min-width.',
    purpose: 'Makes interfaces adapt effortlessly from 360px phones to 1440px+ desktops.',
    syntax: '@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}',
    codeExample: `<style>
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 16px; }
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .card { padding: 14px; background: #0d1326; border: 1px solid #1e293b; border-radius: 8px; }
  @media (min-width: 480px) {
    .cards { grid-template-columns: 1fr 1fr; }
    .card { border-color: #64ffda; }
  }
</style>
<div class="cards">
  <div class="card">Card 1 (1 col mobile / 2 cols 480px+)</div>
  <div class="card">Card 2</div>
</div>`,
    expectedOutput: 'Stacks cards vertically when narrow and places them side-by-side at 480px+.',
    useCases: ['Responsive columns, mobile navigation drawers, typography scaling'],
    tips: ['Always include <meta name="viewport" content="width=device-width, initial-scale=1.0"> in HTML so mobile media queries work!'],
    commonMistakes: ['Writing conflicting desktop and mobile overrides instead of clean mobile-first min-width steps.'],
    relatedIds: ['css-grid', 'css-container-queries', 'html-meta'],
    quiz: {
      id: 'q-css-media',
      question: 'In a mobile-first CSS approach, which media query condition is normally used to scale up to tablets and desktops?',
      options: ['min-width', 'max-width', 'device-only', 'min-height'],
      correctIndex: 0,
      explanation: 'Mobile-first stylesheets define mobile defaults first and enhance larger screens using min-width breakpoints.',
    },
  },
  {
    id: 'css-container-queries',
    tech: 'css',
    categoryId: 'css-additional',
    categoryName: 'Additional CSS Properties',
    title: '@container Queries & scroll-behavior',
    subtitle: 'Component-level responsive styling and smooth anchor scrolling',
    difficulty: 'Intermediate',
    browserSupport: 'Modern Baseline',
    keywords: ['container query', '@container', 'container-type', 'scroll-behavior', 'cursor'],
    explanation:
      'Modern @container queries let a reusable card adapt to the width of its own parent container (sidebar vs full page) instead of the whole browser viewport. scroll-behavior: smooth animates in-page #anchor jumps.',
    purpose: 'Builds truly modular components and smooth scrolling experiences.',
    syntax: '.wrapper { container-type: inline-size; }\n@container (min-width: 400px) { .card { display: flex; } }',
    codeExample: `<style>
  html { scroll-behavior: smooth; }
  body { background: #010409; color: #f8fafc; font-family: sans-serif; padding: 16px; }
  .panel { container-type: inline-size; }
  .widget { display: grid; gap: 10px; padding: 14px; background: #0d1326; border: 1px solid #1e293b; border-radius: 8px; }
  @container (min-width: 340px) {
    .widget { grid-template-columns: 1fr 1fr; border-color: #64ffda; }
  }
</style>
<div class="panel">
  <div class="widget">
    <div>Left Metric</div>
    <div>Right Metric (adapts to parent width)</div>
  </div>
</div>`,
    expectedOutput: 'Renders a responsive widget driven by its container’s inline size.',
    useCases: ['Reusable cards placed in both narrow sidebars and wide grids', 'Smooth scroll navigation'],
    tips: ['Supported in all modern evergreen browsers (Chrome 105+, Firefox 110+, Safari 16+).'],
    commonMistakes: ['Forgetting to set container-type: inline-size on the parent wrapper before writing @container.'],
    relatedIds: ['css-media-queries', 'css-grid'],
    quiz: {
      id: 'q-css-container',
      question: 'Which property must be set on a parent wrapper so child styles can respond to @container width?',
      options: ['container-type: inline-size', 'display: container', 'position: relative', 'overflow: container'],
      correctIndex: 0,
      explanation: 'Setting container-type: inline-size turns the element into a query container for @container width queries.',
    },
  },
];

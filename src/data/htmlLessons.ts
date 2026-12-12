import { LessonRecord } from '../types/curriculum';

export const HTML_LESSONS_CORE: LessonRecord[] = [
  // 1. HTML Document Structure
  {
    id: 'html-doctype',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<!DOCTYPE html>',
    subtitle: 'Declares HTML5 standards mode at the very top of a webpage',
    difficulty: 'Beginner',
    keywords: ['doctype', 'html5', 'standards mode', 'declaration', 'root'],
    explanation:
      'The <!DOCTYPE html> declaration tells the browser that the document uses modern HTML5 standards. Without it, browsers can fall back into legacy quirks mode and render box sizes inconsistently.',
    purpose: 'Ensures consistent, modern standards-compliant rendering across all browsers.',
    syntax: '<!DOCTYPE html>\n<html lang="en">\n  ...\n</html>',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>HTML5 Standards Mode</title>
  <style>
    body { font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc; }
    .box { padding: 14px; border: 2px solid #64ffda; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="box">Browser is running in HTML5 Standards Mode!</div>
</body>
</html>`,
    expectedOutput: 'Renders a styled box inside a clean HTML5 standards-mode document.',
    useCases: ['Required as line 1 of every modern HTML webpage', 'Prevents CSS layout bugs caused by quirks mode'],
    tips: ['It is not an HTML tag and does not need a closing tag.', 'Always place it before <html> with no leading text before it.'],
    commonMistakes: ['Forgetting <!DOCTYPE html> and triggering browser quirks mode.', 'Using old verbose HTML4 or XHTML doctype strings.'],
    relatedIds: ['html-html', 'html-head', 'html-meta'],
    miniChallenge: {
      prompt: 'Change the box border color to #e34c26 and update the heading text inside the div.',
      hint: 'Edit the CSS border color inside <style> and the text inside <div class="box">.',
    },
    quiz: {
      id: 'q-html-doctype',
      question: 'Where must <!DOCTYPE html> be placed in an HTML document?',
      options: [
        'At the very first line before <html>',
        'Inside the <head> tag after <title>',
        'At the bottom of <body>',
        'Inside a <meta> element',
      ],
      correctIndex: 0,
      explanation: '<!DOCTYPE html> must appear on the very first line before <html> so the browser activates HTML5 standards mode immediately.',
    },
  },
  {
    id: 'html-html',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<html>',
    subtitle: 'The root element wrapping the entire HTML document',
    difficulty: 'Beginner',
    keywords: ['html', 'root', 'lang', 'document'],
    explanation:
      'The <html> element is the root container of every HTML page. All other elements—<head> and <body>—live inside it.',
    purpose: 'Defines the document boundary and declares the primary language using the lang attribute.',
    syntax: '<html lang="en">\n  <head>...</head>\n  <body>...</body>\n</html>',
    attributesOrValues: [
      { name: 'lang', description: 'Declares the natural language of the page (e.g., "en", "ur", "es") for screen readers and search engines.', example: '<html lang="en">' },
      { name: 'dir', description: 'Sets text directionality ("ltr" or "rtl").', example: '<html lang="ar" dir="rtl">' },
    ],
    codeExample: `<!DOCTYPE html>
<html lang="en">
<body style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h1>Root &lt;html&gt; Element</h1>
  <p>This document specifies <code>lang="en"</code> so assistive tools pronounce words accurately.</p>
</body>
</html>`,
    expectedOutput: 'Displays a heading and paragraph inside a properly language-tagged HTML root.',
    useCases: ['Always wraps <head> and <body>', 'Helps screen readers select the right pronunciation voice'],
    tips: ['Always include the lang attribute on <html> for accessibility.'],
    commonMistakes: ['Omitting lang="en", which hurts screen reader accuracy and SEO.'],
    relatedIds: ['html-doctype', 'html-head', 'html-body'],
    quiz: {
      id: 'q-html-html',
      question: 'Which attribute on <html> helps screen readers choose the correct language pronunciation?',
      options: ['lang', 'charset', 'locale', 'name'],
      correctIndex: 0,
      explanation: 'The lang attribute (such as lang="en") tells assistive technologies and browsers the primary language of the page.',
    },
  },
  {
    id: 'html-head',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<head>',
    subtitle: 'Container for machine-readable page metadata, styles, and titles',
    difficulty: 'Beginner',
    keywords: ['head', 'metadata', 'title', 'stylesheets'],
    explanation:
      'The <head> element holds metadata about the document that is not displayed directly on the page canvas—such as the browser tab title, character encoding, stylesheets, and social preview cards.',
    purpose: 'Provides configuration, links, and metadata to browsers and search engines.',
    syntax: '<head>\n  <meta charset="UTF-8">\n  <title>Page Title</title>\n</head>',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Portfolio</title>
  <style>
    body { font-family: sans-serif; background: #0d1117; color: #f8fafc; padding: 20px; }
    .badge { color: #64ffda; font-weight: 600; }
  </style>
</head>
<body>
  <p class="badge">The styles above were loaded from &lt;head&gt;.</p>
</body>
</html>`,
    expectedOutput: 'Renders cyan styled text whose CSS rules were defined inside <head>.',
    useCases: ['Loading CSS stylesheets and Google Fonts', 'Setting <title>, favicons, and SEO <meta> tags'],
    tips: ['Do not place visible elements like <p> or <h1> inside <head>.'],
    commonMistakes: ['Confusing <head> (document metadata) with <header> (visible page header).'],
    relatedIds: ['html-title', 'html-meta', 'html-link', 'html-header'],
    quiz: {
      id: 'q-html-head',
      question: 'What is the difference between <head> and <header>?',
      options: [
        '<head> holds invisible page metadata; <header> is a visible landmark in <body>',
        '<head> is for HTML4 and <header> is for HTML5',
        'Both are visible navigation bars',
        '<header> must appear before <html>',
      ],
      correctIndex: 0,
      explanation: '<head> contains metadata (title, meta, CSS links) for the browser, whereas <header> contains visible introductory content inside <body>.',
    },
  },
  {
    id: 'html-title',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<title>',
    subtitle: 'Sets the document title shown in browser tabs and search results',
    difficulty: 'Beginner',
    keywords: ['title', 'tab', 'seo', 'bookmark'],
    explanation:
      'The <title> element defines the plain-text name of the webpage. Browsers show it in the window tab, bookmarks, history, and search engines use it as the clickable headline.',
    purpose: 'Identifies the page clearly in browser tabs, bookmarks, and search engine results.',
    syntax: '<title>Tag Web — Learn HTML</title>',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Tag Web — Learn HTML Basics</title>
</head>
<body style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h2>Inspect the &lt;title&gt; element</h2>
  <p>In a full browser window, the tab title would read: <strong>Tag Web — Learn HTML Basics</strong>.</p>
</body>
</html>`,
    expectedOutput: 'Displays an explanation of how the <title> element populates browser tabs.',
    useCases: ['Every valid HTML document should have one unique <title>', 'Essential for SEO and screen reader page announcements'],
    tips: ['Keep titles concise (around 50–60 characters) and descriptive for each page.'],
    commonMistakes: ['Using identical generic titles like "Home" across every page.'],
    relatedIds: ['html-head', 'html-meta'],
    quiz: {
      id: 'q-html-title',
      question: 'Where does the text inside <title> primarily appear?',
      options: [
        'In the browser tab, bookmarks, and search results',
        'As a large <h1> banner inside <body>',
        'Inside the page footer',
        'Nowhere, it is only a comment',
      ],
      correctIndex: 0,
      explanation: '<title> sets the document title displayed in browser tabs, bookmarks, and search engine result headings.',
    },
  },
  {
    id: 'html-meta',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<meta>',
    subtitle: 'Defines character encoding, viewport scaling, and SEO descriptions',
    difficulty: 'Beginner',
    keywords: ['meta', 'charset', 'viewport', 'description', 'seo'],
    explanation:
      'The <meta> element supplies structured metadata inside <head>. Two <meta> tags are essential on nearly every modern page: charset="UTF-8" for text encoding and viewport for responsive mobile scaling.',
    purpose: 'Configures character sets, mobile viewport sizing, and page descriptions.',
    syntax: '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    attributesOrValues: [
      { name: 'charset', description: 'Sets character encoding, almost always UTF-8.', example: '<meta charset="UTF-8">' },
      { name: 'name', description: 'Metadata key such as viewport, description, or theme-color.', example: '<meta name="description" content="...">' },
      { name: 'content', description: 'The value associated with the name or http-equiv attribute.', example: 'content="width=device-width, initial-scale=1.0"' },
    ],
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Interactive HTML metadata example.">
</head>
<body style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>UTF-8 supports emojis and international scripts seamlessly: ✓ ★ α β</p>
</body>
</html>`,
    expectedOutput: 'Renders special Unicode symbols accurately thanks to UTF-8 encoding.',
    useCases: ['Enabling responsive CSS media queries on mobile devices', 'Providing search snippets via name="description"'],
    tips: ['<meta> is a void element—it has no closing tag.'],
    commonMistakes: ['Forgetting the viewport meta tag, causing mobile browsers to zoom out to desktop width.'],
    relatedIds: ['html-head', 'html-title', 'html-link'],
    quiz: {
      id: 'q-html-meta',
      question: 'Which <meta> tag makes websites scale properly on mobile screens?',
      options: [
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<meta charset="UTF-8">',
        '<meta name="mobile" content="true">',
        '<meta name="responsive" content="auto">',
      ],
      correctIndex: 0,
      explanation: 'The viewport meta tag tells mobile browsers to match the viewport width to the device screen width.',
    },
  },
  {
    id: 'html-body',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<body>',
    subtitle: 'Contains all visible content rendered in the browser viewport',
    difficulty: 'Beginner',
    keywords: ['body', 'content', 'viewport', 'visible'],
    explanation:
      'The <body> element contains every visible part of your webpage—headings, paragraphs, images, forms, navigation bars, and scripts that interact with the page.',
    purpose: 'Holds the renderable document content displayed to users.',
    syntax: '<body>\n  <main>...</main>\n</body>',
    codeExample: `<!DOCTYPE html>
<html lang="en">
<body style="margin: 0; padding: 24px; font-family: sans-serif; background: #0d1326; color: #f8fafc;">
  <h1>Inside the &lt;body&gt;</h1>
  <p>Only one &lt;body&gt; element is allowed per HTML document.</p>
</body>
</html>`,
    expectedOutput: 'Displays a styled dark-blue body container with a heading and paragraph.',
    useCases: ['Wraps all visible page sections', 'Common target for global typography and background CSS'],
    tips: ['There can only be one <body> element in an HTML document.'],
    commonMistakes: ['Putting visible content outside <body> or creating multiple <body> tags.'],
    relatedIds: ['html-html', 'html-head', 'html-main'],
    quiz: {
      id: 'q-html-body',
      question: 'How many <body> elements can a valid HTML document contain?',
      options: ['Exactly one', 'One per section', 'As many as needed', 'None if <main> is used'],
      correctIndex: 0,
      explanation: 'An HTML document must contain only one <body> element.',
    },
  },
  {
    id: 'html-link',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<link>',
    subtitle: 'Connects external stylesheets, icons, and web manifests',
    difficulty: 'Beginner',
    keywords: ['link', 'stylesheet', 'icon', 'favicon', 'manifest'],
    explanation:
      'The <link> element (placed inside <head>) links the current HTML document to external resources such as CSS stylesheets, favicons, and PWA manifests. Unlike <a>, it does not create a clickable hyperlink in the text.',
    purpose: 'Loads external stylesheets, icons, canonical URLs, and preconnect hints.',
    syntax: '<link rel="stylesheet" href="styles.css">',
    attributesOrValues: [
      { name: 'rel', description: 'Relationship of the linked resource (stylesheet, icon, canonical, manifest).', example: 'rel="stylesheet"' },
      { name: 'href', description: 'URL or path to the external resource.', example: 'href="/styles.css"' },
    ],
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>">
  <style>
    body { font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc; }
    .card { border: 1px solid #64ffda; padding: 14px; border-radius: 8px; }
  </style>
</head>
<body>
  <div class="card">&lt;link rel="stylesheet" href="..."&gt; is how external CSS files are attached.</div>
</body>
</html>`,
    expectedOutput: 'Shows a card explaining how <link> attaches external CSS stylesheets.',
    useCases: ['Linking external .css files', 'Adding site favicons and PWA manifests'],
    tips: ['<link> is a void element and belongs inside <head>.'],
    commonMistakes: ['Confusing <link> (metadata link in <head>) with <a> (clickable anchor link in <body>).'],
    relatedIds: ['html-head', 'html-style', 'html-a'],
    quiz: {
      id: 'q-html-link',
      question: 'Which tag is used inside <head> to attach an external CSS file?',
      options: ['<link rel="stylesheet" href="style.css">', '<a href="style.css">', '<style src="style.css">', '<css href="style.css">'],
      correctIndex: 0,
      explanation: '<link rel="stylesheet" href="..."> is the standard way to load an external CSS file.',
    },
  },
  {
    id: 'html-style',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<style>',
    subtitle: 'Embeds internal CSS rules directly inside an HTML document',
    difficulty: 'Beginner',
    keywords: ['style', 'internal css', 'css'],
    explanation:
      'The <style> element lets you write CSS rules directly inside an HTML file, typically inside <head>. It is great for small single-page demos, critical above-the-fold styles, or quick experiments.',
    purpose: 'Applies embedded CSS styling rules to elements in the document.',
    syntax: '<style>\n  h1 { color: #64ffda; }\n</style>',
    codeExample: `<style>
  body { background: #0d1117; color: #f8fafc; font-family: sans-serif; padding: 20px; }
  .pill { display: inline-block; padding: 8px 14px; border: 1px solid #64ffda; color: #64ffda; border-radius: 6px; }
</style>
<div class="pill">Styled using an internal &lt;style&gt; block</div>`,
    expectedOutput: 'Displays a cyan-outlined box styled by the <style> block.',
    useCases: ['Single-file prototypes and live playgrounds', 'Inlining critical CSS for faster first paint'],
    tips: ['For multi-page sites, prefer an external .css file loaded via <link> so browsers can cache it.'],
    commonMistakes: ['Writing HTML tags inside <style> instead of CSS selectors and rules.'],
    relatedIds: ['html-link', 'html-head', 'html-script'],
    quiz: {
      id: 'q-html-style',
      question: 'What kind of code goes inside a <style> element?',
      options: ['CSS rules', 'JavaScript functions', 'HTML headings', 'JSON objects'],
      correctIndex: 0,
      explanation: 'The <style> element contains CSS rules that style elements on the page.',
    },
  },
  {
    id: 'html-script',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<script>',
    subtitle: 'Embeds or loads executable JavaScript code in a webpage',
    difficulty: 'Beginner',
    keywords: ['script', 'javascript', 'defer', 'module', 'src'],
    explanation:
      'The <script> element embeds inline JavaScript or loads an external .js file via src. Modern scripts typically use defer or type="module" so they do not block HTML parsing.',
    purpose: 'Adds interactivity, DOM updates, and logic via JavaScript.',
    syntax: '<script src="app.js" defer></script>',
    attributesOrValues: [
      { name: 'src', description: 'URL of an external JavaScript file.', example: '<script src="main.js" defer></script>' },
      { name: 'defer', description: 'Downloads the script in parallel and runs it after HTML parsing completes.', example: '<script src="app.js" defer></script>' },
      { name: 'type="module"', description: 'Treats the script as an ES module supporting import/export and automatic deferring.', example: '<script type="module" src="main.js"></script>' },
    ],
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <button id="btn" style="padding: 8px 16px; background: #64ffda; color: #010409; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">
    Click to run &lt;script&gt;
  </button>
  <p id="msg">Waiting for click...</p>
</div>
<script>
  document.getElementById('btn').addEventListener('click', () => {
    document.getElementById('msg').textContent = 'JavaScript executed cleanly!';
  });
</script>`,
    expectedOutput: 'Clicking the button updates the paragraph text using inline JavaScript.',
    useCases: ['Loading application bundles with type="module"', 'Adding interactive event handlers'],
    tips: ['Always include a closing </script> tag even when using src="...".'],
    commonMistakes: ['Writing <script src="app.js" /> as a self-closing tag—HTML ignores self-closing syntax on <script>.'],
    relatedIds: ['html-noscript', 'html-head', 'js-variables'],
    quiz: {
      id: 'q-html-script',
      question: 'What does the defer attribute do on an external <script> tag?',
      options: [
        'Downloads in parallel and executes after the HTML document is parsed',
        'Stops the script from running at all',
        'Converts JavaScript into CSS',
        'Runs the script before <!DOCTYPE html>',
      ],
      correctIndex: 0,
      explanation: 'defer downloads the script without blocking HTML parsing and runs it in order once the DOM is ready.',
    },
  },
  {
    id: 'html-noscript',
    tech: 'html',
    categoryId: 'html-structure',
    categoryName: 'HTML Document Structure',
    title: '<noscript>',
    subtitle: 'Displays fallback content when JavaScript is disabled',
    difficulty: 'Beginner',
    keywords: ['noscript', 'fallback', 'accessibility'],
    explanation:
      'The <noscript> element defines HTML content that browsers display only if scripting is disabled or unsupported.',
    purpose: 'Provides graceful fallback messaging when JavaScript cannot run.',
    syntax: '<noscript>Please enable JavaScript to use the interactive editor.</noscript>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>JavaScript is enabled in this preview.</p>
  <noscript>
    <p style="color: #f7df1e;">Fallback: JavaScript is disabled in your browser.</p>
  </noscript>
</div>`,
    expectedOutput: 'Shows the normal message because JavaScript is active; hides <noscript>.',
    useCases: ['Informing users when an interactive app requires JavaScript'],
    tips: ['Keep <noscript> messages polite and helpful.'],
    commonMistakes: ['Putting critical content inside <noscript> that normal users also need to see.'],
    relatedIds: ['html-script', 'html-body'],
    quiz: {
      id: 'q-html-noscript',
      question: 'When is the content inside <noscript> displayed to the user?',
      options: [
        'Only when JavaScript is disabled or unsupported',
        'Every time the page loads',
        'Only when CSS fails to load',
        'Whenever console.log is called',
      ],
      correctIndex: 0,
      explanation: 'Browsers render <noscript> content only when scripting is turned off or unsupported.',
    },
  },

  // 2. Headings and Paragraphs
  {
    id: 'html-headings',
    tech: 'html',
    categoryId: 'html-headings-paragraphs',
    categoryName: 'Headings and Paragraphs',
    title: '<h1> to <h6>',
    subtitle: 'Six levels of hierarchical document headings',
    difficulty: 'Beginner',
    keywords: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'heading', 'hierarchy'],
    explanation:
      'HTML provides six heading levels from <h1> (most important) to <h6> (least important). Headings build a logical outline that screen readers and search engines rely on to navigate a page.',
    purpose: 'Structures sections and sub-sections in a clear visual and semantic hierarchy.',
    syntax: '<h1>Page Title</h1>\n<h2>Section Heading</h2>\n<h3>Subsection</h3>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h1 style="color: #64ffda; margin-top: 0;">h1: Main Topic</h1>
  <h2>h2: Major Section</h2>
  <h3>h3: Subsection</h3>
  <h4>h4: Detail Heading</h4>
  <h5>h5: Minor Heading</h5>
  <h6>h6: Lowest Level</h6>
</div>`,
    expectedOutput: 'Displays all six heading levels descending from <h1> to <h6>.',
    useCases: ['Creating an accessible page outline', 'Separating major sections and article subtopics'],
    tips: ['Use one primary <h1> per page, and avoid skipping levels (e.g., jumping from <h1> straight to <h4>).'],
    commonMistakes: ['Choosing a heading level just for its default font size instead of using CSS.'],
    relatedIds: ['html-p', 'html-section', 'html-article'],
    miniChallenge: {
      prompt: 'Add a <p> description beneath the <h2> heading.',
      hint: 'Insert <p>Your description here</p> right after <h2>h2: Major Section</h2>.',
    },
    quiz: {
      id: 'q-html-headings',
      question: 'Why should you avoid skipping heading levels (like jumping from <h1> to <h4>)?',
      options: [
        'It breaks the logical document outline used by screen readers and SEO',
        'Browsers refuse to render <h4> without <h3>',
        'It disables CSS styles on the page',
        'It causes JavaScript syntax errors',
      ],
      correctIndex: 0,
      explanation: 'Assistive technologies rely on sequential heading levels (h1 -> h2 -> h3) to navigate page sections.',
    },
  },
  {
    id: 'html-p',
    tech: 'html',
    categoryId: 'html-headings-paragraphs',
    categoryName: 'Headings and Paragraphs',
    title: '<p>',
    subtitle: 'Represents a block-level paragraph of text',
    difficulty: 'Beginner',
    keywords: ['p', 'paragraph', 'text', 'block'],
    explanation:
      'The <p> tag defines a paragraph. Browsers automatically start a <p> on a new line and add vertical spacing above and below it.',
    purpose: 'Groups sentences into readable paragraphs.',
    syntax: '<p>HTML is the backbone of every webpage.</p>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>First paragraph: HTML stands for HyperText Markup Language.</p>
  <p>Second paragraph: Browsers collapse extra spaces   and line breaks inside HTML source code.</p>
</div>`,
    expectedOutput: 'Renders two cleanly separated paragraphs with automatic spacing.',
    useCases: ['Body copy in articles, lessons, and descriptions'],
    tips: ['Do not put block elements like <div> or another <p> inside a <p> tag.'],
    commonMistakes: ['Using multiple <br> tags instead of separate <p> elements for paragraphs.'],
    relatedIds: ['html-headings', 'html-br', 'html-hr'],
    quiz: {
      id: 'q-html-p',
      question: 'What happens to multiple consecutive spaces inside a <p> element?',
      options: [
        'Browsers collapse them into a single space',
        'Browsers preserve every space verbatim',
        'Browsers convert them into tabs',
        'They cause an HTML parse error',
      ],
      correctIndex: 0,
      explanation: 'HTML collapses consecutive whitespace characters into a single space unless preserved with CSS or <pre>.',
    },
  },
  {
    id: 'html-br',
    tech: 'html',
    categoryId: 'html-headings-paragraphs',
    categoryName: 'Headings and Paragraphs',
    title: '<br>',
    subtitle: 'Inserts a single line break inside text such as poems or addresses',
    difficulty: 'Beginner',
    keywords: ['br', 'line break', 'newline'],
    explanation:
      'The <br> void element produces a line break within a block of text. It is meant for content where line breaks are part of the meaning, like postal addresses or poetry.',
    purpose: 'Forces a line break without starting a new paragraph.',
    syntax: '123 Web Street<br>\nLahore, Pakistan',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <address style="font-style: normal; line-height: 1.7;">
    Tag Web Studio<br>
    Web Learning Division<br>
    Lahore, Pakistan
  </address>
</div>`,
    expectedOutput: 'Displays a three-line postal address with crisp line breaks.',
    useCases: ['Postal addresses', 'Lines of a poem or song'],
    tips: ['Use CSS margin/padding or separate <p> tags for spacing between sections, not <br><br>.'],
    commonMistakes: ['Stacking multiple <br> tags to create vertical layout gaps.'],
    relatedIds: ['html-p', 'html-hr', 'html-code-pre'],
    quiz: {
      id: 'q-html-br',
      question: 'When is <br> the right element to use?',
      options: [
        'Inside a poem or postal address where line breaks are meaningful',
        'To add 40px of spacing between two cards',
        'To wrap an entire paragraph',
        'Inside <head> metadata',
      ],
      correctIndex: 0,
      explanation: 'Use <br> for meaningful line breaks like addresses or verse, and use CSS margin for layout spacing.',
    },
  },
  {
    id: 'html-hr',
    tech: 'html',
    categoryId: 'html-headings-paragraphs',
    categoryName: 'Headings and Paragraphs',
    title: '<hr>',
    subtitle: 'Creates a thematic break or horizontal divider between topics',
    difficulty: 'Beginner',
    keywords: ['hr', 'horizontal rule', 'divider', 'thematic break'],
    explanation:
      'The <hr> void element represents a thematic shift between paragraphs or sections—like a scene change in a story—and renders by default as a horizontal line.',
    purpose: 'Separates distinct topics or scenes semantically and visually.',
    syntax: '<hr>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h3>Part 1: Structure</h3>
  <p>HTML builds the skeleton of the page.</p>
  <hr style="border: none; border-top: 1px solid #1e293b; margin: 16px 0;">
  <h3>Part 2: Presentation</h3>
  <p>CSS adds colors, spacing, and layout.</p>
</div>`,
    expectedOutput: 'Shows two sections divided by a subtle horizontal border line.',
    useCases: ['Separating distinct chapters or topics in an article'],
    tips: ['Style <hr> with CSS border-top rather than deprecated HTML attributes like width or size.'],
    commonMistakes: ['Using <hr> purely for decorative borders around cards instead of CSS borders.'],
    relatedIds: ['html-p', 'html-br', 'html-section'],
    quiz: {
      id: 'q-html-hr',
      question: 'What does <hr> represent semantically in HTML5?',
      options: [
        'A thematic break between paragraphs or topics',
        'A header row in a table',
        'A hypertext reference link',
        'A highlighted text span',
      ],
      correctIndex: 0,
      explanation: '<hr> represents a thematic break or topic shift between content blocks.',
    },
  },

  // 3. Text and Inline Elements
  {
    id: 'html-strong-em',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<strong> & <em>',
    subtitle: 'Semantic strong importance and stressed emphasis inline tags',
    difficulty: 'Beginner',
    keywords: ['strong', 'em', 'bold', 'italic', 'emphasis'],
    explanation:
      '<strong> indicates serious importance or urgency (usually bold), while <em> marks stressed emphasis that changes how a sentence is read (usually italic). Screen readers convey this meaning to users.',
    purpose: 'Adds semantic importance and vocal emphasis to inline words.',
    syntax: '<strong>Warning:</strong> Save your work <em>before</em> closing.',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc; line-height: 1.7;">
  <p><strong>Important:</strong> Always validate user input.</p>
  <p>I asked for <em>two</em> files, not three.</p>
</div>`,
    expectedOutput: 'Displays bold important warning text and italicized stressed emphasis.',
    useCases: ['Highlighting critical warnings with <strong>', 'Changing sentence inflection with <em>'],
    tips: ['Prefer <strong> and <em> over <b> and <i> whenever the text carries real importance or emphasis.'],
    commonMistakes: ['Using <strong> only for styling headings instead of proper <h2>/<h3> tags.'],
    relatedIds: ['html-span', 'html-mark', 'html-p'],
    quiz: {
      id: 'q-html-strong-em',
      question: 'Why are <strong> and <em> preferred over <b> and <i> for meaningful emphasis?',
      options: [
        'They communicate semantic importance and stress to screen readers',
        '<b> and <i> do not work in modern browsers',
        '<strong> makes text larger than <h1>',
        '<em> adds a background highlight',
      ],
      correctIndex: 0,
      explanation: '<strong> and <em> carry semantic meaning for assistive tools, whereas <b> and <i> are purely stylistic.',
    },
  },
  {
    id: 'html-span',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<span>',
    subtitle: 'Generic inline container for targeting text with CSS or JS',
    difficulty: 'Beginner',
    keywords: ['span', 'inline', 'container', 'text'],
    explanation:
      '<span> has no inherent visual effect or semantic meaning. It wraps a small portion of inline text so you can style it with CSS or update it dynamically with JavaScript.',
    purpose: 'Hooks CSS classes or JavaScript updates onto inline text fragments.',
    syntax: '<p>Status: <span class="ready">Ready</span></p>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Learn <span style="color: #e34c26; font-weight: 700;">HTML</span>,
     <span style="color: #60a5fa; font-weight: 700;">CSS</span>, and
     <span style="color: #f7df1e; font-weight: 700;">JavaScript</span> interactively.</p>
</div>`,
    expectedOutput: 'Colors the three technology names inline without breaking the sentence.',
    useCases: ['Highlighting a single word in a sentence', 'Updating a counter or price inside text via JS'],
    tips: ['Use <span> only when no more specific semantic tag (like <code>, <mark>, or <time>) fits.'],
    commonMistakes: ['Putting block elements like <div> or <p> inside a <span>.'],
    relatedIds: ['html-div', 'html-mark', 'html-code-pre'],
    quiz: {
      id: 'q-html-span',
      question: 'What is the default display behavior of <span>?',
      options: ['Inline (flows inside text without line breaks)', 'Block (starts on a new line)', 'Hidden', 'Flex container'],
      correctIndex: 0,
      explanation: '<span> is an inline element—it wraps text without forcing line breaks.',
    },
  },
  {
    id: 'html-code-pre',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<code> & <pre>',
    subtitle: 'Displays inline code snippets and preformatted multi-line blocks',
    difficulty: 'Beginner',
    keywords: ['code', 'pre', 'kbd', 'samp', 'monospace'],
    explanation:
      '<code> marks short inline programming syntax. Wrapping <code> inside <pre> preserves exact indentation, spaces, and line breaks for multi-line code blocks.',
    purpose: 'Presents technical code cleanly in monospace typography.',
    syntax: '<pre><code>const name = "Tag Web";\nconsole.log(name);</code></pre>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Call <code style="background:#1e293b; padding:2px 6px; border-radius:4px; color:#64ffda;">console.log()</code> to debug.</p>
  <pre style="background:#0b0f19; border:1px solid #1e293b; padding:12px; border-radius:8px; color:#e2e8f0;"><code>function greet(user) {
  return "Hello, " + user;
}</code></pre>
</div>`,
    expectedOutput: 'Renders an inline highlighted code token and a formatted multi-line code block.',
    useCases: ['Documentation tutorials and API references', 'Preserving ASCII diagrams or formatted logs'],
    tips: ['Escape < and > as &lt; and &gt; when showing HTML code inside <code>.'],
    commonMistakes: ['Forgetting to escape < and > inside <code>, causing the browser to execute them as real tags.'],
    relatedIds: ['html-span', 'html-blockquote-q', 'html-kbd'],
    quiz: {
      id: 'q-html-code-pre',
      question: 'Why is <code> often placed inside <pre> for multi-line code snippets?',
      options: [
        '<pre> preserves exact spaces, indentation, and line breaks',
        '<pre> automatically compiles JavaScript',
        '<code> cannot be used without <pre>',
        '<pre> hides the code from search engines',
      ],
      correctIndex: 0,
      explanation: '<pre> preserves whitespace and newlines, while <code> identifies the content semantically as computer code.',
    },
  },
  {
    id: 'html-blockquote-q',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<blockquote> & <q>',
    subtitle: 'Semantic block and inline quotations with source attribution',
    difficulty: 'Beginner',
    keywords: ['blockquote', 'q', 'cite', 'quote'],
    explanation:
      '<blockquote> marks a standalone multi-line quotation from another source. <q> marks a short inline quote within a sentence, and browsers automatically wrap it in quotation marks.',
    purpose: 'Quotes external sources clearly with optional cite URLs.',
    syntax: '<blockquote cite="https://example.com">Quoted text</blockquote>',
    attributesOrValues: [
      { name: 'cite', description: 'URL pointing to the original source of the quotation.', example: 'cite="https://developer.mozilla.org"' },
    ],
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <blockquote style="margin: 0 0 12px; padding: 12px 16px; border: 1px solid #1e293b; background: #0d1326; border-radius: 8px;">
    The power of the Web is in its universality.
    <footer style="margin-top:6px; color:#94a3b8; font-size:0.875rem;">— Tim Berners-Lee</footer>
  </blockquote>
  <p>As the motto says: <q>Learn by building.</q></p>
</div>`,
    expectedOutput: 'Renders a styled quotation card and a sentence with automatic quotes around <q>.',
    useCases: ['Editorial quotes, documentation citations, and testimonials'],
    tips: ['Use <cite> for the title of a creative work (like a book or specification).'],
    commonMistakes: ['Using <blockquote> purely to indent normal non-quoted paragraphs.'],
    relatedIds: ['html-p', 'html-mark', 'html-abbr'],
    quiz: {
      id: 'q-html-blockquote',
      question: 'Which attribute on <blockquote> specifies the URL of the quoted source?',
      options: ['cite', 'href', 'src', 'source'],
      correctIndex: 0,
      explanation: 'The cite attribute stores the reference URL for a quotation in <blockquote> or <q>.',
    },
  },
  {
    id: 'html-mark',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<mark>',
    subtitle: 'Highlights text for relevance such as search matches',
    difficulty: 'Beginner',
    keywords: ['mark', 'highlight', 'search'],
    explanation:
      'The <mark> element highlights a run of text because of its relevance in a specific context—like matching keywords in search results.',
    purpose: 'Visually calls attention to contextually relevant text.',
    syntax: '<p>Search result: <mark>Flexbox</mark> layout guide.</p>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Showing matches for <mark style="background:#f7df1e; color:#010409; padding:2px 5px; border-radius:4px;">semantic</mark> HTML elements.</p>
</div>`,
    expectedOutput: 'Highlights the word "semantic" in high-contrast yellow.',
    useCases: ['Highlighting matching query terms in search results', 'Drawing attention to key passages in study notes'],
    tips: ['Ensure high contrast between <mark> background and text color.'],
    commonMistakes: ['Using <mark> instead of <strong> for general warnings.'],
    relatedIds: ['html-strong-em', 'html-span'],
    quiz: {
      id: 'q-html-mark',
      question: 'What is the most appropriate use case for <mark>?',
      options: [
        'Highlighting matching terms in search results or study notes',
        'Creating main navigation links',
        'Marking deleted prices',
        'Wrapping an entire article',
      ],
      correctIndex: 0,
      explanation: '<mark> denotes text highlighted for contextual reference, such as search query matches.',
    },
  },
  {
    id: 'html-sub-sup',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<sub> & <sup>',
    subtitle: 'Renders subscript and superscript typographic characters',
    difficulty: 'Beginner',
    keywords: ['sub', 'sup', 'subscript', 'superscript', 'math', 'chemical'],
    explanation:
      '<sub> lowers text below the baseline (used in chemical formulas like H2O), while <sup> raises text above the baseline (used for exponents like x^2 or ordinal suffixes).',
    purpose: 'Formats scientific formulas, exponents, and footnote markers accurately.',
    syntax: 'H<sub>2</sub>O and E = mc<sup>2</sup>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc; font-size: 1.1rem;">
  <p>Water formula: H<sub>2</sub>O</p>
  <p>Pythagorean theorem: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>
</div>`,
    expectedOutput: 'Displays lowered 2 in H2O and raised 2 exponents in the equation.',
    useCases: ['Chemical formulas, mathematical powers, footnote numbers'],
    tips: ['Only use <sub> and <sup> where typographic convention requires them—not for decorative alignment.'],
    commonMistakes: ['Mixing up <sub> (below) and <sup> (above).'],
    relatedIds: ['html-span', 'html-abbr'],
    quiz: {
      id: 'q-html-sub-sup',
      question: 'Which markup renders "x squared" accurately?',
      options: ['x<sup>2</sup>', 'x<sub>2</sub>', 'x<top>2</top>', 'x<exp>2</exp>'],
      correctIndex: 0,
      explanation: '<sup> renders superscript text above the baseline, ideal for exponents.',
    },
  },
  {
    id: 'html-abbr',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<abbr>',
    subtitle: 'Defines abbreviations and acronyms with an expanded title',
    difficulty: 'Beginner',
    keywords: ['abbr', 'acronym', 'abbreviation', 'title'],
    explanation:
      'The <abbr> tag represents an abbreviation or acronym like CSS or API. Adding a title attribute lets users hover to see the full expansion.',
    purpose: 'Clarifies unfamiliar acronyms for readers and assistive tools.',
    syntax: '<abbr title="Cascading Style Sheets">CSS</abbr>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Hover over <abbr title="HyperText Markup Language" style="text-decoration: underline dotted #64ffda; cursor: help;">HTML</abbr> to view its full name.</p>
</div>`,
    expectedOutput: 'Displays HTML with a dotted cyan underline and hover tooltip.',
    useCases: ['Explaining technical acronyms in documentation'],
    tips: ['Always provide the full expansion in the title attribute on first mention.'],
    commonMistakes: ['Relying only on hover tooltips for mobile users—also spell out unfamiliar terms in text.'],
    relatedIds: ['html-time', 'html-code-pre'],
    quiz: {
      id: 'q-html-abbr',
      question: 'Which attribute stores the full expansion of an <abbr> tag?',
      options: ['title', 'alt', 'full', 'label'],
      correctIndex: 0,
      explanation: 'The title attribute provides the expanded meaning of the abbreviation.',
    },
  },
  {
    id: 'html-del-ins',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<del> & <ins>',
    subtitle: 'Tracks removed and newly inserted document edits',
    difficulty: 'Intermediate',
    keywords: ['del', 'ins', 'deleted', 'inserted', 'diff'],
    explanation:
      '<del> marks text that has been deleted (shown with a strikethrough), and <ins> marks newly added text (usually underlined).',
    purpose: 'Represents document revisions, price updates, or changelogs semantically.',
    syntax: '<p>Price: <del>$49</del> <ins>$0 (Free)</ins></p>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Course fee: <del style="color:#94a3b8;">$49</del> <ins style="color:#64ffda; text-decoration:none; font-weight:600;">Free Forever</ins></p>
</div>`,
    expectedOutput: 'Shows a crossed-out $49 followed by highlighted Free Forever.',
    useCases: ['Changelogs, document edits, discounted pricing'],
    tips: ['Use datetime="..." on <del> and <ins> if recording when an edit occurred.'],
    commonMistakes: ['Using <s> when tracking an actual document edit (<del> is better for edits; <s> is for no-longer-accurate info).'],
    relatedIds: ['html-mark', 'html-strong-em'],
    quiz: {
      id: 'q-html-del-ins',
      question: 'Which pair of tags represents deleted and newly inserted edits?',
      options: ['<del> and <ins>', '<rem> and <add>', '<cut> and <paste>', '<old> and <new>'],
      correctIndex: 0,
      explanation: '<del> represents deleted content and <ins> represents inserted content.',
    },
  },
  {
    id: 'html-kbd',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<kbd>',
    subtitle: 'Represents keyboard shortcuts or user keystrokes',
    difficulty: 'Beginner',
    keywords: ['kbd', 'keyboard', 'shortcut', 'key'],
    explanation:
      'The <kbd> element marks keyboard input such as Ctrl+K or Enter, making shortcuts visually clear in tutorials and developer tools.',
    purpose: 'Indicates keys or key combinations the user should press.',
    syntax: 'Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search.',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Press <kbd style="background:#1e293b; border:1px solid #334155; padding:2px 7px; border-radius:4px; font-family:monospace;">Ctrl</kbd> + <kbd style="background:#1e293b; border:1px solid #334155; padding:2px 7px; border-radius:4px; font-family:monospace;">K</kbd> to open Global Search.</p>
</div>`,
    expectedOutput: 'Renders styled keycap shortcuts inline inside a sentence.',
    useCases: ['Keyboard shortcut hints and CLI tutorials'],
    tips: ['Wrap each individual key in its own <kbd> tag for crisp keycap styling.'],
    commonMistakes: ['Using <code> for keyboard keys instead of <kbd>.'],
    relatedIds: ['html-code-pre', 'html-span'],
    quiz: {
      id: 'q-html-kbd',
      question: 'Which HTML element specifically represents user keyboard input?',
      options: ['<kbd>', '<key>', '<shortcut>', '<input>'],
      correctIndex: 0,
      explanation: '<kbd> stands for keyboard input and marks keystrokes or shortcuts.',
    },
  },
  {
    id: 'html-time',
    tech: 'html',
    categoryId: 'html-text-inline',
    categoryName: 'Text and Inline Elements',
    title: '<time>',
    subtitle: 'Encodes human-readable dates and machine-readable datetime values',
    difficulty: 'Beginner',
    keywords: ['time', 'date', 'datetime', 'calendar'],
    explanation:
      'The <time> element lets you show a friendly date to humans while providing an exact ISO 8601 date in the datetime attribute for calendars and search engines.',
    purpose: 'Combines readable dates with machine-parseable timestamps.',
    syntax: '<time datetime="2026-12-12">December 12, 2026</time>',
    attributesOrValues: [
      { name: 'datetime', description: 'ISO 8601 formatted date, time, or duration.', example: 'datetime="2026-12-12T10:00"' },
    ],
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>Published on <time datetime="2026-12-12" style="color:#64ffda;">December 12, 2026</time></p>
</div>`,
    expectedOutput: 'Displays a friendly readable date backed by a valid machine-readable datetime.',
    useCases: ['Blog publish dates, event schedules, release notes'],
    tips: ['Always use YYYY-MM-DD format in the datetime attribute for dates.'],
    commonMistakes: ['Writing non-standard date formats inside datetime="...".'],
    relatedIds: ['html-article', 'html-abbr'],
    quiz: {
      id: 'q-html-time',
      question: 'Which attribute on <time> provides the machine-readable ISO date?',
      options: ['datetime', 'date', 'iso', 'value'],
      correctIndex: 0,
      explanation: 'The datetime attribute holds the standard ISO 8601 date/time string.',
    },
  },

  // 4. Links and Navigation
  {
    id: 'html-a',
    tech: 'html',
    categoryId: 'html-links',
    categoryName: 'Links and Navigation',
    title: '<a>',
    subtitle: 'Creates clickable hyperlinks to pages, sections, emails, or downloads',
    difficulty: 'Beginner',
    keywords: ['a', 'anchor', 'href', 'link', 'target', 'noopener'],
    explanation:
      'The <a> (anchor) element is the cornerstone of the World Wide Web. Its href attribute points to external websites, internal pages, page section IDs (#section), mailto: addresses, or downloadable files.',
    purpose: 'Connects documents and resources with clickable navigation links.',
    syntax: '<a href="https://tag-web.is-cool.dev/" target="_blank" rel="noopener noreferrer">Visit Tag Web</a>',
    attributesOrValues: [
      { name: 'href', description: 'Destination URL, relative path, #id fragment, or mailto: link.', example: 'href="#top"' },
      { name: 'target', description: 'Where to open the link (_self by default, or _blank for a new tab).', example: 'target="_blank"' },
      { name: 'rel', description: 'Relationship and security flags; always add noopener noreferrer with target="_blank".', example: 'rel="noopener noreferrer"' },
      { name: 'download', description: 'Prompts the browser to download the linked file instead of navigating to it.', example: 'download="cheatsheet.pdf"' },
    ],
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc; display:flex; flex-direction:column; gap:10px;">
  <a href="#footer-note" style="color:#64ffda;">Jump to section below (#footer-note)</a>
  <a href="mailto:adansuhailch@gmail.com" style="color:#60a5fa;">Email Creator (mailto:)</a>
  <p id="footer-note" style="margin-top:40px; color:#94a3b8;">Anchor target reached!</p>
</div>`,
    expectedOutput: 'Renders an internal jump link and a mailto link.',
    useCases: ['Site navigation menus', 'In-page table of contents jump links', 'File downloads'],
    tips: ['Write descriptive link text ("Download HTML Cheatsheet") rather than vague "Click here".', 'Pair target="_blank" with rel="noopener noreferrer" for security.'],
    commonMistakes: ['Using clickable <div> elements instead of real <a> tags for navigation, breaking keyboard and screen reader access.'],
    relatedIds: ['html-nav', 'html-link', 'html-button'],
    miniChallenge: {
      prompt: 'Add a third link pointing to https://tag-web.is-cool.dev/ that opens safely in a new tab.',
      hint: 'Include target="_blank" and rel="noopener noreferrer".',
    },
    quiz: {
      id: 'q-html-a',
      question: 'Which attributes should always accompany target="_blank" on external links?',
      options: ['rel="noopener noreferrer"', 'rel="external"', 'security="strict"', 'sandbox="safe"'],
      correctIndex: 0,
      explanation: 'rel="noopener noreferrer" prevents the newly opened tab from accessing window.opener on your page.',
    },
  },
  {
    id: 'html-nav',
    tech: 'html',
    categoryId: 'html-links',
    categoryName: 'Links and Navigation',
    title: '<nav>',
    subtitle: 'Semantic landmark wrapping major navigation link groups',
    difficulty: 'Beginner',
    keywords: ['nav', 'navigation', 'menu', 'landmark', 'breadcrumb'],
    explanation:
      'The <nav> element designates major navigation blocks such as the top site bar, sidebar menu, or breadcrumb trail. Screen readers let users jump directly to <nav> landmarks.',
    purpose: 'Groups primary navigation links semantically for assistive technologies.',
    syntax: '<nav aria-label="Main Navigation">\n  <a href="/">Home</a>\n  <a href="/html">HTML</a>\n</nav>',
    attributesOrValues: [
      { name: 'aria-label', description: 'Distinguishes multiple <nav> landmarks (e.g., "Primary" vs "Breadcrumb").', example: 'aria-label="Primary Navigation"' },
    ],
    codeExample: `<nav aria-label="Main" style="display:flex; gap:16px; padding:14px 20px; background:#0b0f19; border:1px solid #1e293b; border-radius:8px; font-family:sans-serif;">
  <a href="#home" style="color:#64ffda; text-decoration:none; font-weight:600;">Home</a>
  <a href="#html" style="color:#f8fafc; text-decoration:none;">HTML</a>
  <a href="#css" style="color:#f8fafc; text-decoration:none;">CSS</a>
  <a href="#js" style="color:#f8fafc; text-decoration:none;">JavaScript</a>
</nav>`,
    expectedOutput: 'Displays a horizontal dark navigation bar with four links.',
    useCases: ['Top header navigation bars', 'Breadcrumb trails', 'Sidebar lesson trees'],
    tips: ['Not every single link needs a <nav> wrapper—reserve it for major navigation blocks.'],
    commonMistakes: ['Creating multiple <nav> regions without distinct aria-label names.'],
    relatedIds: ['html-a', 'html-header', 'html-ul'],
    quiz: {
      id: 'q-html-nav',
      question: 'What should you add if a page has more than one <nav> landmark (such as top bar and breadcrumbs)?',
      options: ['Distinct aria-label attributes', 'Multiple <head> tags', 'Extra <body> tags', 'Inline scripts'],
      correctIndex: 0,
      explanation: 'Adding descriptive aria-label attributes helps screen reader users tell navigation regions apart.',
    },
  },
  {
    id: 'html-base',
    tech: 'html',
    categoryId: 'html-links',
    categoryName: 'Links and Navigation',
    title: '<base>',
    subtitle: 'Sets the base URL for all relative links in a document',
    difficulty: 'Intermediate',
    keywords: ['base', 'relative url', 'href'],
    explanation:
      'Placed inside <head>, <base> defines a default base URL (and optional default target) for every relative link on the page.',
    purpose: 'Controls how relative URLs resolve across a document.',
    syntax: '<base href="https://tag-web.is-cool.dev/">',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <p>With <code>&lt;base href="https://tag-web.is-cool.dev/"&gt;</code>, a relative link like <code>href="cheatsheets"</code> resolves to the base domain.</p>
</div>`,
    expectedOutput: 'Explains how <base> modifies relative link resolution.',
    useCases: ['Static sites hosted under a nested subfolder'],
    tips: ['Only one <base> element is allowed per document, and it affects anchor (#id) links too—use with care!'],
    commonMistakes: ['Forgetting that <base> can break in-page #hash links if not handled carefully.'],
    relatedIds: ['html-a', 'html-head'],
    quiz: {
      id: 'q-html-base',
      question: 'Where must <base> be placed in an HTML file?',
      options: ['Inside <head>', 'Inside <footer>', 'Inside <nav>', 'At the end of <body>'],
      correctIndex: 0,
      explanation: '<base> is metadata and must be placed inside <head>.',
    },
  },

  // 5. Lists
  {
    id: 'html-ul',
    tech: 'html',
    categoryId: 'html-lists',
    categoryName: 'Lists',
    title: '<ul> & <li>',
    subtitle: 'Unordered bulleted list for items where sequence does not matter',
    difficulty: 'Beginner',
    keywords: ['ul', 'li', 'unordered list', 'bullets'],
    explanation:
      '<ul> creates an unordered list of items wrapped in <li> tags. By default, browsers display bullets, though CSS often styles <ul> for navigation menus or feature checklists.',
    purpose: 'Groups related items when order is not strict.',
    syntax: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>',
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h3 style="margin-top:0; color:#64ffda;">Core Web Stack</h3>
  <ul style="line-height: 1.8;">
    <li>HTML — Structure</li>
    <li>CSS — Visual Styling</li>
    <li>JavaScript — Interactivity</li>
  </ul>
</div>`,
    expectedOutput: 'Renders a three-item bulleted list.',
    useCases: ['Feature lists', 'Navigation menus inside <nav>', 'Ingredient lists'],
    tips: ['Direct children of <ul> should always be <li> elements (not bare <p> or <div> elements).'],
    commonMistakes: ['Putting <div> or <span> directly inside <ul> without wrapping in <li>.'],
    relatedIds: ['html-ol', 'html-dl', 'html-nav'],
    quiz: {
      id: 'q-html-ul',
      question: 'Which element must be the direct child of <ul> or <ol>?',
      options: ['<li>', '<p>', '<item>', '<span>'],
      correctIndex: 0,
      explanation: 'Only <li> (or script-supporting elements) should be direct children of <ul> and <ol>.',
    },
  },
  {
    id: 'html-ol',
    tech: 'html',
    categoryId: 'html-lists',
    categoryName: 'Lists',
    title: '<ol>',
    subtitle: 'Ordered numbered list for step-by-step instructions or rankings',
    difficulty: 'Beginner',
    keywords: ['ol', 'ordered list', 'numbered', 'start', 'reversed'],
    explanation:
      '<ol> renders a numbered list where order matters—like installation steps, recipes, or top rankings. You can customize numbering with start, type, and reversed.',
    purpose: 'Displays sequential steps or ranked items automatically.',
    syntax: '<ol start="1">\n  <li>Write HTML</li>\n  <li>Add CSS</li>\n</ol>',
    attributesOrValues: [
      { name: 'start', description: 'Integer starting number for the list.', example: '<ol start="5">' },
      { name: 'type', description: 'Marker style: "1", "a", "A", "i", or "I".', example: '<ol type="A">' },
      { name: 'reversed', description: 'Counts down instead of up.', example: '<ol reversed>' },
    ],
    codeExample: `<div style="font-family: sans-serif; padding: 20px; background: #0d1117; color: #f8fafc;">
  <h3 style="margin-top:0; color:#64ffda;">Learning Sequence</h3>
  <ol style="line-height: 1.8;">
    <li>Learn Document Structure</li>
    <li>Style with Box Model &amp; Flexbox</li>
    <li>Add Behavior with JavaScript</li>
  </ol>
</div>`,
    expectedOutput: 'Renders a numbered 1, 2, 3 list.',
    useCases: ['Tutorials and step-by-step guides', 'Top 10 rankings', 'Breadcrumbs'],
    tips: ['Let the browser number <ol> automatically instead of typing "1." inside <li>.'],
    commonMistakes: ['Using <ul> when steps clearly depend on order.'],
    relatedIds: ['html-ul', 'html-dl'],
    quiz: {
      id: 'q-html-ol',
      question: 'Which attribute makes an <ol> list count backwards?',
      options: ['reversed', 'desc', 'backward', 'invert'],
      correctIndex: 0,
      explanation: 'Adding the boolean reversed attribute makes <ol> count down.',
    },
  },
  {
    id: 'html-dl',
    tech: 'html',
    categoryId: 'html-lists',
    categoryName: 'Lists',
    title: '<dl>, <dt> & <dd>',
    subtitle: 'Description list for term-definition pairs and key-value metadata',
    difficulty: 'Intermediate',
    keywords: ['dl', 'dt', 'dd', 'description list', 'glossary'],
    explanation:
      '<dl> wraps a description list made of terms (<dt>) and their matching descriptions (<dd>). It is ideal for glossaries, FAQs, and metadata specs.',
    purpose: 'Pairs names/terms cleanly with their definitions or values.',
    syntax: '<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model</dd>\n</dl>',
    codeExample: `<dl style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc; line-height:1.6;">
  <dt style="color:#64ffda; font-weight:700;">HTML</dt>
  <dd style="margin:0 0 12px 16px; color:#94a3b8;">Structures webpage content semantically.</dd>
  <dt style="color:#64ffda; font-weight:700;">CSS</dt>
  <dd style="margin:0 0 0 16px; color:#94a3b8;">Controls layout, colors, and typography.</dd>
</dl>`,
    expectedOutput: 'Displays two term-and-definition pairs.',
    useCases: ['Glossaries and FAQ lists', 'Product specifications and metadata pairs'],
    tips: ['One <dt> can have multiple <dd> items, and vice versa.'],
    commonMistakes: ['Using <dl> just for indentation instead of key-value pairs.'],
    relatedIds: ['html-ul', 'html-ol'],
    quiz: {
      id: 'q-html-dl',
      question: 'Inside a <dl> description list, what do <dt> and <dd> stand for?',
      options: [
        'Description term (<dt>) and description details (<dd>)',
        'Data table (<dt>) and data cell (<dd>)',
        'Document title (<dt>) and document data (<dd>)',
        'Div title (<dt>) and div detail (<dd>)',
      ],
      correctIndex: 0,
      explanation: '<dt> defines the term and <dd> gives the description or value for that term.',
    },
  },

  // 6. Tables
  {
    id: 'html-table',
    tech: 'html',
    categoryId: 'html-tables',
    categoryName: 'Tables',
    title: '<table>, <tr>, <th> & <td>',
    subtitle: 'Core elements for displaying structured tabular data',
    difficulty: 'Beginner',
    keywords: ['table', 'tr', 'th', 'td', 'rows', 'columns'],
    explanation:
      '<table> builds a two-dimensional grid of rows (<tr>). Header cells use <th> (bold & centered by default, with scope for screen readers), while data cells use <td>.',
    purpose: 'Organizes comparisons, schedules, and numeric datasets into rows and columns.',
    syntax: '<table>\n  <tr><th>Tag</th><th>Role</th></tr>\n  <tr><td>&lt;p&gt;</td><td>Paragraph</td></tr>\n</table>',
    attributesOrValues: [
      { name: 'scope', description: 'On <th>, indicates whether header applies to "col" or "row".', example: '<th scope="col">Property</th>' },
      { name: 'colspan / rowspan', description: 'Spans a cell across multiple columns or rows.', example: '<td colspan="2">Summary</td>' },
    ],
    codeExample: `<table style="width:100%; border-collapse:collapse; font-family:sans-serif; background:#0d1326; color:#f8fafc;">
  <thead>
    <tr style="background:#0b0f19;">
      <th scope="col" style="padding:10px; border:1px solid #1e293b; text-align:left; color:#64ffda;">Language</th>
      <th scope="col" style="padding:10px; border:1px solid #1e293b; text-align:left; color:#64ffda;">Primary Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px; border:1px solid #1e293b;">HTML</td>
      <td style="padding:10px; border:1px solid #1e293b;">Structure</td>
    </tr>
    <tr>
      <td style="padding:10px; border:1px solid #1e293b;">CSS</td>
      <td style="padding:10px; border:1px solid #1e293b;">Design &amp; Layout</td>
    </tr>
  </tbody>
</table>`,
    expectedOutput: 'Renders a clean dark-themed two-column comparison table.',
    useCases: ['Pricing comparisons, timetables, spreadsheets, scoreboards'],
    tips: ['Never use <table> for whole-page layout—use CSS Flexbox and Grid instead.'],
    commonMistakes: ['Using <td> instead of <th scope="col"> for column headers.'],
    relatedIds: ['html-table-sections', 'html-caption', 'css-grid'],
    quiz: {
      id: 'q-html-table',
      question: 'Which cell tag and attribute improve accessibility for table column headers?',
      options: ['<th scope="col">', '<td header="true">', '<tr role="head">', '<col title="header">'],
      correctIndex: 0,
      explanation: '<th scope="col"> clearly associates a column header with all cells in that column for screen readers.',
    },
  },
  {
    id: 'html-table-sections',
    tech: 'html',
    categoryId: 'html-tables',
    categoryName: 'Tables',
    title: '<thead>, <tbody> & <tfoot>',
    subtitle: 'Semantic row groups for table headers, body data, and summaries',
    difficulty: 'Intermediate',
    keywords: ['thead', 'tbody', 'tfoot', 'table'],
    explanation:
      'Grouping table rows into <thead>, <tbody>, and <tfoot> clarifies meaning, simplifies CSS striping, and lets browsers repeat headers when printing multi-page tables.',
    purpose: 'Separates table headers, main records, and summary footers.',
    syntax: '<table>\n  <thead>...</thead>\n  <tbody>...</tbody>\n  <tfoot>...</tfoot>\n</table>',
    codeExample: `<table style="width:100%; border-collapse:collapse; font-family:sans-serif; background:#0d1326; color:#f8fafc;">
  <thead>
    <tr><th style="padding:8px; border:1px solid #1e293b; text-align:left;">Module</th><th style="padding:8px; border:1px solid #1e293b; text-align:right;">Topics</th></tr>
  </thead>
  <tbody>
    <tr><td style="padding:8px; border:1px solid #1e293b;">Basics</td><td style="padding:8px; border:1px solid #1e293b; text-align:right;">7</td></tr>
    <tr><td style="padding:8px; border:1px solid #1e293b;">Functions</td><td style="padding:8px; border:1px solid #1e293b; text-align:right;">7</td></tr>
  </tbody>
  <tfoot style="background:#0b0f19; font-weight:700; color:#64ffda;">
    <tr><td style="padding:8px; border:1px solid #1e293b;">Subtotal</td><td style="padding:8px; border:1px solid #1e293b; text-align:right;">14</td></tr>
  </tfoot>
</table>`,
    expectedOutput: 'Renders a table with distinct header, body, and subtotal footer rows.',
    useCases: ['Financial tables, grade reports, inventory sheets'],
    tips: ['Always wrap data rows inside <tbody> for predictable DOM structure.'],
    commonMistakes: ['Putting <tr> elements directly inside <table> while mixing <thead> without <tbody>.'],
    relatedIds: ['html-table', 'html-caption'],
    quiz: {
      id: 'q-html-table-sections',
      question: 'Which element groups summary rows such as totals at the bottom of a table?',
      options: ['<tfoot>', '<tbottom>', '<tsummary>', '<tbody class="end">'],
      correctIndex: 0,
      explanation: '<tfoot> semantically groups footer or summary rows of a table.',
    },
  },
  {
    id: 'html-caption',
    tech: 'html',
    categoryId: 'html-tables',
    categoryName: 'Tables',
    title: '<caption> & <colgroup>',
    subtitle: 'Provides accessible table titles and column-level styling',
    difficulty: 'Intermediate',
    keywords: ['caption', 'colgroup', 'col', 'table'],
    explanation:
      '<caption> acts as the official title of a <table> and must appear as its first child. <colgroup> and <col> allow applying background or width rules across whole columns.',
    purpose: 'Names tables accessibly and styles columns cleanly.',
    syntax: '<table>\n  <caption>Weekly Study Hours</caption>\n  ...\n</table>',
    codeExample: `<table style="width:100%; border-collapse:collapse; font-family:sans-serif; color:#f8fafc;">
  <caption style="margin-bottom:8px; font-weight:700; color:#64ffda; text-align:left;">Table 1: Tag Web Study Plan</caption>
  <colgroup>
    <col style="background:#0b0f19;">
    <col style="background:#0d1326;">
  </colgroup>
  <tr><th style="padding:8px; border:1px solid #1e293b;">Day</th><th style="padding:8px; border:1px solid #1e293b;">Focus</th></tr>
  <tr><td style="padding:8px; border:1px solid #1e293b;">Monday</td><td style="padding:8px; border:1px solid #1e293b;">HTML5 Semantics</td></tr>
</table>`,
    expectedOutput: 'Displays a titled table with distinct column backgrounds via <colgroup>.',
    useCases: ['Accessible data tables in reports and documentation'],
    tips: ['Place <caption> immediately after the opening <table> tag.'],
    commonMistakes: ['Putting <caption> outside <table> or after <tbody>.'],
    relatedIds: ['html-table', 'html-table-sections'],
    quiz: {
      id: 'q-html-caption',
      question: 'Where must <caption> be placed inside a <table>?',
      options: [
        'Immediately as the first child inside <table>',
        'After </tfoot> at the end',
        'Inside <thead>',
        'Outside <table> right above it',
      ],
      correctIndex: 0,
      explanation: 'HTML requires <caption> to be the very first child element of <table>.',
    },
  },

  // 7. Forms
  {
    id: 'html-form',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<form>',
    subtitle: 'Collects and submits user input with built-in browser validation',
    difficulty: 'Beginner',
    keywords: ['form', 'action', 'method', 'submit', 'validation'],
    explanation:
      'The <form> element wraps interactive inputs, selects, and buttons. Submitting a form triggers built-in HTML5 constraint validation before sending data or running a JavaScript submit handler.',
    purpose: 'Groups user inputs and manages form submission and validation.',
    syntax: '<form action="/contact" method="post">\n  ...\n</form>',
    attributesOrValues: [
      { name: 'action', description: 'URL endpoint that receives the form submission.', example: 'action="/submit"' },
      { name: 'method', description: 'HTTP method ("get" or "post").', example: 'method="post"' },
      { name: 'novalidate', description: 'Disables native browser validation bubbles when using custom JS validation.', example: '<form novalidate>' },
    ],
    codeExample: `<form onsubmit="event.preventDefault(); document.getElementById('out').textContent='Submitted: ' + this.user.value;" style="font-family:sans-serif; padding:20px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">
  <label for="user" style="display:block; margin-bottom:6px;">Username</label>
  <input id="user" name="user" required placeholder="adan" style="padding:8px; border-radius:6px; border:1px solid #334155; background:#010409; color:#f8fafc;">
  <button type="submit" style="margin-left:8px; padding:8px 14px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Submit</button>
  <p id="out" style="margin-top:12px; color:#64ffda;"></p>
</form>`,
    expectedOutput: 'Validates that username is non-empty and prints the submitted value.',
    useCases: ['Contact forms, search bars, filters, settings panels'],
    tips: ['Always use event.preventDefault() inside JS submit listeners when handling forms in SPAs.'],
    commonMistakes: ['Nesting one <form> inside another <form>, which is invalid in HTML.'],
    relatedIds: ['html-label', 'html-input', 'html-button'],
    quiz: {
      id: 'q-html-form',
      question: 'Which HTTP methods are supported natively by <form method="...">?',
      options: ['get and post', 'put and delete', 'fetch and send', 'push and pull'],
      correctIndex: 0,
      explanation: 'HTML forms natively support method="get" and method="post" (plus dialog inside <dialog>).',
    },
  },
  {
    id: 'html-label',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<label>',
    subtitle: 'Binds an accessible text label to a form control',
    difficulty: 'Beginner',
    keywords: ['label', 'for', 'accessibility', 'input'],
    explanation:
      'The <label> element links a visible caption to an input via matching for and id attributes. Clicking the label focuses the input (or toggles a checkbox), and screen readers announce it clearly.',
    purpose: 'Makes form inputs accessible to screen readers and easier to click/tap.',
    syntax: '<label for="email">Email Address</label>\n<input id="email" type="email">',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <label for="email-box" style="display:block; margin-bottom:6px; font-weight:600;">Email Address (click this label!)</label>
  <input id="email-box" type="email" placeholder="you@example.com" style="padding:8px 12px; border-radius:6px; border:1px solid #334155; background:#0d1326; color:#f8fafc;">
</div>`,
    expectedOutput: 'Clicking the label automatically places focus inside the email input.',
    useCases: ['Every visible text field, checkbox, radio button, and select dropdown'],
    tips: ['Never replace <label> with placeholder text alone—placeholders disappear as soon as the user types.'],
    commonMistakes: ['Setting for="..." to the input name instead of its id.'],
    relatedIds: ['html-input', 'html-form', 'html-fieldset'],
    quiz: {
      id: 'q-html-label',
      question: 'Which input attribute must match the <label for="..."> attribute?',
      options: ['id', 'name', 'type', 'placeholder'],
      correctIndex: 0,
      explanation: 'The for attribute on <label> binds to the matching id attribute on the form control.',
    },
  },
  {
    id: 'html-input',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<input>',
    subtitle: 'Multi-purpose input control supporting text, email, numbers, dates, and checkboxes',
    difficulty: 'Beginner',
    keywords: ['input', 'text', 'email', 'password', 'checkbox', 'radio', 'range'],
    explanation:
      '<input> adapts its UI and keyboard/validation rules based on its type attribute—from text, email, and password to number, date, color, range, checkbox, and radio.',
    purpose: 'Captures single-line text, selections, files, dates, and numeric values.',
    syntax: '<input type="email" name="email" required placeholder="name@domain.com">',
    attributesOrValues: [
      { name: 'type', description: 'Control type: text, email, password, number, checkbox, radio, date, range, file.', example: 'type="password"' },
      { name: 'required', description: 'Prevents form submission if empty.', example: 'required' },
      { name: 'min / max / step', description: 'Constrains numeric or range inputs.', example: 'min="0" max="100"' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc; display:grid; gap:12px; max-width:340px;">
  <label>Text: <input type="text" value="Tag Web" style="width:100%; padding:6px; background:#0d1326; color:#f8fafc; border:1px solid #1e293b; border-radius:6px;"></label>
  <label>Color: <input type="color" value="#64ffda"></label>
  <label>Range: <input type="range" min="0" max="100" value="65"></label>
</div>`,
    expectedOutput: 'Renders text, native color picker, and range slider inputs.',
    useCases: ['Login fields, search inputs, sliders, checkboxes, radio groups'],
    tips: ['Use specific types like type="email" or type="tel" so mobile devices show helpful keyboards.'],
    commonMistakes: ['Giving radio buttons different name attributes when they belong to the same single-choice group.'],
    relatedIds: ['html-label', 'html-textarea', 'html-select', 'html-datalist'],
    quiz: {
      id: 'q-html-input',
      question: 'How do you group radio buttons so only one option can be selected at a time?',
      options: [
        'Give all radio buttons in the group the same name attribute',
        'Give them all the same id attribute',
        'Set type="single"',
        'Wrap them in <ul>',
      ],
      correctIndex: 0,
      explanation: 'Radio buttons sharing the same name attribute form a mutually exclusive group.',
    },
  },
  {
    id: 'html-textarea',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<textarea>',
    subtitle: 'Multi-line text input box for messages, comments, or code',
    difficulty: 'Beginner',
    keywords: ['textarea', 'multiline', 'message', 'rows'],
    explanation:
      'Unlike <input type="text">, <textarea> supports multiple lines and wraps text automatically. Note that <textarea> requires a closing tag and holds its initial text between the tags rather than in a value attribute.',
    purpose: 'Captures longer multi-line user text.',
    syntax: '<textarea name="message" rows="4" placeholder="Write your message..."></textarea>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <label for="bio" style="display:block; margin-bottom:6px;">Short Bio</label>
  <textarea id="bio" rows="4" cols="36" style="padding:10px; border-radius:8px; border:1px solid #334155; background:#0d1326; color:#f8fafc;">Learning HTML, CSS, and JS on Tag Web!</textarea>
</div>`,
    expectedOutput: 'Renders an editable four-row text box prefilled with text.',
    useCases: ['Contact form messages, comments, feedback notes'],
    tips: ['Always pair <textarea> with a <label>.'],
    commonMistakes: ['Trying to set initial text with <textarea value="...">. Put default text between <textarea> and </textarea>.'],
    relatedIds: ['html-input', 'html-label', 'html-form'],
    quiz: {
      id: 'q-html-textarea',
      question: 'Where do you place default initial text for a <textarea> in HTML?',
      options: [
        'Between the opening <textarea> and closing </textarea> tags',
        'In a value="..." attribute',
        'In a text="..." attribute',
        'Inside a child <p> tag',
      ],
      correctIndex: 0,
      explanation: '<textarea> takes its initial content between its opening and closing tags.',
    },
  },
  {
    id: 'html-select',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<select>, <option> & <optgroup>',
    subtitle: 'Accessible dropdown list of selectable choices',
    difficulty: 'Beginner',
    keywords: ['select', 'option', 'optgroup', 'dropdown'],
    explanation:
      '<select> creates a dropdown menu populated with <option> items. <optgroup> organizes long lists into labeled sections.',
    purpose: 'Lets users pick one (or multiple) predefined options cleanly.',
    syntax: '<select name="track">\n  <option value="html">HTML</option>\n</select>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <label for="topic" style="display:block; margin-bottom:6px;">Choose Track</label>
  <select id="topic" style="padding:8px 12px; border-radius:6px; background:#0d1326; color:#f8fafc; border:1px solid #334155;">
    <optgroup label="Core Web">
      <option value="html">HTML5 Structure</option>
      <option value="css">CSS3 Layout</option>
      <option value="js">JavaScript ES6+</option>
    </optgroup>
  </select>
</div>`,
    expectedOutput: 'Renders a grouped dropdown menu with three selectable tracks.',
    useCases: ['Country selectors, category filters, sorting dropdowns'],
    tips: ['Always provide meaningful value="..." attributes on every <option>.'],
    commonMistakes: ['Forgetting to link a <label> to the <select> element.'],
    relatedIds: ['html-datalist', 'html-input', 'html-label'],
    quiz: {
      id: 'q-html-select',
      question: 'Which element groups related <option> items inside a <select> dropdown?',
      options: ['<optgroup>', '<group>', '<fieldset>', '<section>'],
      correctIndex: 0,
      explanation: '<optgroup label="..."> creates labeled non-selectable group headers inside <select>.',
    },
  },
  {
    id: 'html-button',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<button>',
    subtitle: 'Interactive button element for actions and form submission',
    difficulty: 'Beginner',
    keywords: ['button', 'submit', 'reset', 'click'],
    explanation:
      'The <button> element triggers user actions in JavaScript or submits/resets forms. Always set type="button" on non-submit buttons inside forms so they do not accidentally submit the form.',
    purpose: 'Provides accessible, keyboard-activatable clickable actions.',
    syntax: '<button type="button">Run Code</button>',
    attributesOrValues: [
      { name: 'type', description: '"submit" (default inside forms), "button" (JS actions), or "reset".', example: 'type="button"' },
      { name: 'disabled', description: 'Prevents clicks and dims the button.', example: 'disabled' },
    ],
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <button type="button" onclick="this.textContent='Clicked!'" style="padding:10px 18px; background:#6366f1; color:#fff; border:none; border-radius:8px; font-weight:600; cursor:pointer;">
    Click Me
  </button>
</div>`,
    expectedOutput: 'Renders an indigo button whose label changes when clicked.',
    useCases: ['Form submit buttons', 'Opening modals, toggling menus, running code'],
    tips: ['Use <button> for actions on the current page and <a> for navigating to URLs.'],
    commonMistakes: ['Using <div onclick="..."> instead of <button>, which breaks Enter/Space keyboard support.'],
    relatedIds: ['html-form', 'html-a', 'js-event-listener'],
    quiz: {
      id: 'q-html-button',
      question: 'What is the default type of a <button> placed inside a <form> if you omit the type attribute?',
      options: ['submit', 'button', 'reset', 'none'],
      correctIndex: 0,
      explanation: 'A <button> without a type inside a <form> defaults to type="submit".',
    },
  },
  {
    id: 'html-fieldset',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<fieldset> & <legend>',
    subtitle: 'Groups related form fields under a shared accessible caption',
    difficulty: 'Intermediate',
    keywords: ['fieldset', 'legend', 'form group', 'radio group'],
    explanation:
      '<fieldset> groups related controls (such as shipping address inputs or radio choices), and <legend> provides the caption for that group—which screen readers announce before reading the fields.',
    purpose: 'Organizes complex forms into clear, accessible logical groups.',
    syntax: '<fieldset>\n  <legend>Experience Level</legend>\n  ...\n</fieldset>',
    codeExample: `<fieldset style="font-family:sans-serif; padding:16px; border:1px solid #1e293b; border-radius:8px; background:#0d1326; color:#f8fafc;">
  <legend style="color:#64ffda; font-weight:600; padding:0 6px;">Preferred Track</legend>
  <label style="margin-right:12px;"><input type="radio" name="lvl" value="html" checked> HTML</label>
  <label style="margin-right:12px;"><input type="radio" name="lvl" value="css"> CSS</label>
  <label><input type="radio" name="lvl" value="js"> JS</label>
</fieldset>`,
    expectedOutput: 'Displays a bordered fieldset group titled "Preferred Track" with three radio options.',
    useCases: ['Radio button and checkbox groups', 'Multi-section checkout or profile forms'],
    tips: ['Setting disabled on <fieldset> disables all form controls inside it at once.'],
    commonMistakes: ['Placing <legend> anywhere other than the first child of <fieldset>.'],
    relatedIds: ['html-form', 'html-label', 'html-input'],
    quiz: {
      id: 'q-html-fieldset',
      question: 'Which element provides the accessible title for a <fieldset>?',
      options: ['<legend>', '<caption>', '<label>', '<title>'],
      correctIndex: 0,
      explanation: '<legend> serves as the caption for a parent <fieldset> group.',
    },
  },
  {
    id: 'html-datalist',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<datalist>',
    subtitle: 'Supplies native autocomplete suggestions for an <input>',
    difficulty: 'Intermediate',
    keywords: ['datalist', 'autocomplete', 'suggestions', 'input'],
    explanation:
      '<datalist> provides a dropdown of suggested <option> values while still letting users type any custom value into the linked <input>.',
    purpose: 'Adds zero-JavaScript autocomplete suggestions to text inputs.',
    syntax: '<input list="tags">\n<datalist id="tags"><option value="flex"></datalist>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc;">
  <label for="tag-search" style="display:block; margin-bottom:6px;">Search an HTML Tag:</label>
  <input id="tag-search" list="tag-options" placeholder="Type e.g. article..." style="padding:8px; background:#0d1326; color:#f8fafc; border:1px solid #334155; border-radius:6px;">
  <datalist id="tag-options">
    <option value="&lt;article&gt;">
    <option value="&lt;section&gt;">
    <option value="&lt;header&gt;">
    <option value="&lt;footer&gt;">
  </datalist>
</div>`,
    expectedOutput: 'Typing or clicking the input reveals matching autocomplete options.',
    useCases: ['Search bars with suggested tags', 'City or language inputs allowing custom entries'],
    tips: ['Match the input list="..." attribute to the datalist id="..." attribute.'],
    commonMistakes: ['Using <datalist> when only fixed options are allowed (use <select> instead).'],
    relatedIds: ['html-input', 'html-select'],
    quiz: {
      id: 'q-html-datalist',
      question: 'Which attribute connects an <input> to a <datalist>?',
      options: ['list', 'for', 'datalist', 'options'],
      correctIndex: 0,
      explanation: 'The input list attribute references the id of the <datalist> element.',
    },
  },
  {
    id: 'html-progress-meter',
    tech: 'html',
    categoryId: 'html-forms',
    categoryName: 'Forms',
    title: '<progress> & <meter>',
    subtitle: 'Native bars for task completion progress and scalar measurements',
    difficulty: 'Intermediate',
    keywords: ['progress', 'meter', 'gauge', 'bar'],
    explanation:
      '<progress> represents completion of an ongoing task (like file upload or course completion). <meter> represents a static measurement within a known range (like battery level or storage used).',
    purpose: 'Displays accessible progress bars and scalar gauges natively.',
    syntax: '<progress value="75" max="100">75%</progress>',
    codeExample: `<div style="font-family:sans-serif; padding:20px; background:#0d1117; color:#f8fafc; display:grid; gap:12px;">
  <label>Course Progress (65%): <progress value="65" max="100"></progress></label>
  <label>Disk Usage (70%): <meter value="0.7" min="0" max="1" optimum="0.3" high="0.75"></meter></label>
</div>`,
    expectedOutput: 'Renders a native progress bar and a color-coded meter gauge.',
    useCases: ['Lesson completion bars (<progress>)', 'Quiz scores or resource capacity (<meter>)'],
    tips: ['Always include fallback text inside <progress>75%</progress> for screen readers.'],
    commonMistakes: ['Using <progress> for static gauges like disk space (use <meter>).'],
    relatedIds: ['html-form', 'html-template'],
    quiz: {
      id: 'q-html-progress-meter',
      question: 'When should you choose <meter> over <progress>?',
      options: [
        'For static measurements within a known range like battery or storage usage',
        'For tracking download completion percentage',
        'For indeterminate loading spinners',
        'For multi-line form inputs',
      ],
      correctIndex: 0,
      explanation: '<meter> represents a scalar value in a fixed range (like storage or ratings), whereas <progress> tracks task completion.',
    },
  },
];

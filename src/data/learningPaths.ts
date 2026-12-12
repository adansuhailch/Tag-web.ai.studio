import { LearningPath } from '../types/curriculum';

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-html',
    tech: 'html',
    title: 'HTML Mastery Path',
    description: 'Build a rock-solid foundation from document skeleton and text formatting to accessible forms, tables, and semantic landmarks.',
    steps: [
      {
        title: '1. Document Skeleton',
        description: 'Understand standards mode, root elements, metadata, and visible body structure.',
        lessonIds: ['html-doctype', 'html-html', 'html-head', 'html-title', 'html-meta', 'html-body'],
      },
      {
        title: '2. Headings, Text & Links',
        description: 'Structure readable typography, code snippets, and accessible hyperlinks.',
        lessonIds: ['html-headings', 'html-p', 'html-strong-em', 'html-code-pre', 'html-a', 'html-nav'],
      },
      {
        title: '3. Lists, Tables & Forms',
        description: 'Organize lists, tabular data, and accessible user input forms.',
        lessonIds: ['html-ul', 'html-ol', 'html-table', 'html-form', 'html-label', 'html-input', 'html-button'],
      },
      {
        title: '4. Semantic Landmarks & Media',
        description: 'Use modern HTML5 landmarks, responsive images, SVG, and native disclosures.',
        lessonIds: ['html-header', 'html-main', 'html-article', 'html-section', 'html-footer', 'html-img', 'html-details-summary'],
      },
    ],
  },
  {
    id: 'path-css',
    tech: 'css',
    title: 'CSS Design & Layout Path',
    description: 'Progress cleanly from selectors and the Box Model to Flexbox, CSS Grid, effects, and responsive breakpoints.',
    steps: [
      {
        title: '1. Fundamentals & Typography',
        description: 'Master specificity, CSS custom properties, color formats, and readable type scales.',
        lessonIds: ['css-selectors', 'css-variables', 'css-colors', 'css-pseudo', 'css-font-family', 'css-line-height'],
      },
      {
        title: '2. Box Model & Sizing',
        description: 'Prevent layout overflow with border-box, margin/padding, and fluid constraints.',
        lessonIds: ['css-box-model', 'css-box-sizing', 'css-border-radius', 'css-dimensions', 'css-object-fit'],
      },
      {
        title: '3. Modern Layouts (Flexbox & Grid)',
        description: 'Align components effortlessly in 1D rows/columns and 2D responsive grids.',
        lessonIds: ['css-display', 'css-position', 'css-flexbox', 'css-justify-align', 'css-flex-grow', 'css-grid', 'css-grid-areas'],
      },
      {
        title: '4. Polish, Motion & Responsiveness',
        description: 'Add shadows, filters, accessible animations, and container/media queries.',
        lessonIds: ['css-shadow', 'css-filters', 'css-transition', 'css-keyframes', 'css-media-queries', 'css-container-queries'],
      },
    ],
  },
  {
    id: 'path-javascript',
    tech: 'javascript',
    title: 'JavaScript Developer Path',
    description: 'Move step-by-step from variables and control flow through functions, arrays, DOM events, async Fetch, and Browser APIs.',
    steps: [
      {
        title: '1. Basics & Operators',
        description: 'Work confidently with variables, types, strings, template literals, and strict equality.',
        lessonIds: ['js-variables', 'js-data-types', 'js-type-conversion', 'js-strings', 'js-template-literals', 'js-equality', 'js-ternary'],
      },
      {
        title: '2. Control Flow & Functions',
        description: 'Branch logic, loop cleanly, and master arrow functions, scope, and closures.',
        lessonIds: ['js-if-else', 'js-for-loop', 'js-for-of', 'js-func-declarations', 'js-arrow-functions', 'js-scope', 'js-closures'],
      },
      {
        title: '3. Arrays & Objects',
        description: 'Transform collections immutably with map/filter/reduce, destructuring, and JSON.',
        lessonIds: ['js-arrays-basics', 'js-array-map-filter', 'js-array-reduce', 'js-objects-basics', 'js-obj-destructuring', 'js-json'],
      },
      {
        title: '4. DOM, Events, Async & Browser APIs',
        description: 'Build interactive interfaces with event delegation, async/await, Fetch, and Web Storage.',
        lessonIds: ['js-dom-select', 'js-dom-text-html', 'js-event-delegation', 'js-form-events', 'js-promises', 'js-async-await', 'js-fetch', 'js-localstorage'],
      },
    ],
  },
];

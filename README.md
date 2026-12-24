<p align="center">
  <img
    src="https://raw.githubusercontent.com/adansuhailch/Tag-web.ai.studio/main/public/assets/tag-web-logo.svg"
    alt="Tag Web logo"
    width="116"
  />
</p>

<h1 align="center">Tag Web</h1>

<p align="center">
  <strong>A free, interactive place to learn HTML, CSS, and JavaScript by reading, experimenting, and writing code.</strong>
</p>

<p align="center">
  <a href="https://app-tagweb.vercel.app/"><strong>Open the Learning App →</strong></a>
  &nbsp; · &nbsp;
  <a href="https://thetagweb.netlify.app/">Visit the Official Landing Page</a>
</p>

Tag Web is a browser-based learning platform created by **Hafiz Muhammad Adan** for students and beginner web developers. It brings structured lessons, hands-on code editing, visual CSS experiments, quizzes, and quick-reference resources together in one learning space.

The platform is free to use and does not require an account. Your learning progress is saved in your browser.

## What you can learn

Tag Web currently includes **148 lessons and topics across 31 categories**:

| Learning track | Lessons / topics | Categories |
| --- | ---: | ---: |
| HTML5 | 58 | 10 |
| CSS3 | 27 | 11 |
| JavaScript | 63 | 10 |
| **Total** | **148** | **31** |

The curriculum covers HTML document structure, semantic elements, forms, tables, CSS fundamentals, layout systems, Flexbox, Grid, visual effects, JavaScript fundamentals, functions, arrays, objects, DOM manipulation, events, asynchronous JavaScript, and browser APIs.

## Features

- **Guided learning homepage** — Choose HTML, CSS, or JavaScript, then jump into highlighted topics or browse the full track.
- **Learning dashboard** — See your progress, revisit recent lessons, and open the main learning areas.
- **Universal search** — Find lessons and reference content quickly with the search interface or `Ctrl+K`.
- **Interactive lessons** — Read explanations, explore code examples, edit code in the built-in CodeMirror 6 editor, and inspect the result in a sandboxed preview with console output.
- **CSS playgrounds** — Experiment with Flexbox, CSS Grid, the Box Model, and visual effects. Copy the generated CSS into your own projects.
- **Quizzes and practice** — Practise across the three learning tracks with topic filters, different difficulty levels, randomized questions, and answer explanations.
- **HTML cheatsheets** — Browse five quick-reference collections, copy snippets, and download their PDF versions.
- **Guided learning paths** — Follow structured sequences of lessons from foundational concepts towards more advanced topics.
- **Personal learning space** — Keep track of completed and recently viewed lessons, bookmarks, personal notes, and quiz results.
- **Progress backup** — Export your learning data as a JSON file and import it later. Progress is stored locally in the browser; it does not automatically sync between devices.
- **Installable PWA** — Add Tag Web to a supported device and use cached learning resources offline where available.
- **Contact and feedback** — Send a question, report a lesson issue, or suggest a topic through the contact page.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) and npm
- Git (to clone the repository)

### Run locally

```bash
git clone https://github.com/adansuhailch/Tag-web.ai.studio.git
cd Tag-web.ai.studio
npm install
npm run dev
```

Vite starts the development server on **http://localhost:3000**.

## Build and verify

Run these commands before preparing a production build:

```bash
npm run lint
npm run build
npm run preview
```

- `npm run lint` runs the TypeScript check (`tsc --noEmit`).
- `npm run build` creates the production files in the `dist/` directory.
- `npm run preview` serves the production build locally so you can check it before deployment.

## Contact form configuration

The contact page can send messages directly through EmailJS when the optional configuration is provided. Add these variables to your local environment or deployment settings:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=
```

The auto-reply template is optional. When direct delivery is not configured, visitors can still open a pre-filled email or copy their message.

## Project links

- **Main learning app:** https://app-tagweb.vercel.app/
- **Official landing page:** https://thetagweb.netlify.app/
- **Source code:** https://github.com/adansuhailch/Tag-web.ai.studio

## Feedback and contact

Found an issue, spotted an unclear explanation, or have an idea that could make learning easier? Please use the contact page in the app or email **[adansuhailch@gmail.com](mailto:adansuhailch@gmail.com)**.

---

Created with care by **Hafiz Muhammad Adan**.

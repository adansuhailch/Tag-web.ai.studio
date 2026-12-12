import { LessonRecord } from '../types/curriculum';

export const JS_LESSONS_PART2: LessonRecord[] = [
  // ==================== 6. OBJECTS (6 topics) ====================
  {
    id: 'js-objects-basics',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'Object Literals & Property Access',
    subtitle: 'Grouping related key-value data with dot and bracket notation',
    difficulty: 'Beginner',
    keywords: ['object', 'property', 'dot notation', 'bracket notation'],
    explanation:
      'Objects store collections of key-value pairs. Use dot notation (lesson.title) for static keys and bracket notation (lesson[dynamicKey]) when the key name comes from a variable.',
    purpose: 'Models structured entities like lessons, users, and configuration.',
    syntax: 'const topic = { id: "html-p", tech: "html" };\ntopic.tech; // "html"',
    codeExample: `const lesson = {
  id: "js-objects-basics",
  tech: "javascript",
  free: true,
};

const field = "tech";
console.log("Title ID:", lesson.id);
console.log("Dynamic read:", lesson[field]);`,
    executionSteps: [
      'Creates an object literal with three properties.',
      'Reads lesson.id using dot notation.',
      'Reads lesson[field] dynamically using bracket notation.',
    ],
    expectedOutput: 'Title ID: js-objects-basics\nDynamic read: javascript',
    useCases: ['Modeling lessons, quiz records, settings objects'],
    tips: ['Use Object.keys(), Object.values(), and Object.entries() to inspect object contents cleanly.'],
    commonMistakes: ['Writing obj.keyName when keyName is a variable—use obj[keyName] instead.'],
    relatedIds: ['js-obj-destructuring', 'js-json'],
    quiz: {
      id: 'q-js-objects-basics',
      question: 'When must you use bracket notation obj[key] instead of dot notation obj.key?',
      options: [
        'When the property name is stored in a variable or contains spaces/hyphens',
        'Whenever the value is a number',
        'Only inside classes',
        'Dot notation is deprecated',
      ],
      correctIndex: 0,
      explanation: 'Bracket notation evaluates the expression inside [] as the key name, making it required for dynamic keys.',
    },
  },
  {
    id: 'js-obj-destructuring',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'Object Destructuring & Spread',
    subtitle: 'Extracting object properties cleanly and cloning/merging objects',
    difficulty: 'Beginner',
    keywords: ['destructuring', 'object spread', 'clone', 'merge'],
    explanation:
      'Object destructuring unpacks properties into variables by matching key names, with optional defaults and renaming. Object spread ({ ...a, ...b }) clones or merges properties cleanly.',
    purpose: 'Simplifies function option parameters and immutable state updates.',
    syntax: 'const { title, difficulty = "Beginner" } = lesson;\nconst updated = { ...lesson, completed: true };',
    codeExample: `const profile = { name: "Adan", track: "Frontend" };
const { name, track, role = "Creator" } = profile;
const updated = { ...profile, track: "Full Stack" };

console.log(name, "-", role);
console.log("Updated track:", updated.track);`,
    executionSteps: [
      'Unpacks name and track from profile, applying default "Creator" for role.',
      'Spreads profile into a new object while overriding track.',
    ],
    expectedOutput: 'Adan - Creator\nUpdated track: Full Stack',
    useCases: ['Function configuration objects, immutable localStorage state updates'],
    tips: ['Put default values (= "...") on optional destructured keys to avoid undefined.'],
    commonMistakes: ['Placing ...base after an override property—the spread order matters (later keys win).'],
    relatedIds: ['js-objects-basics', 'js-spread-rest'],
    quiz: {
      id: 'q-js-obj-dest',
      question: 'In const result = { a: 1, ...{ a: 2, b: 3 } };, what is result.a?',
      options: ['2', '1', 'undefined', '[1, 2]'],
      correctIndex: 0,
      explanation: 'Later keys override earlier keys in object literals, so a becomes 2.',
    },
  },
  {
    id: 'js-obj-methods-this',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'Object Methods & "this"',
    subtitle: 'Functions attached to objects and how "this" resolves at call time',
    difficulty: 'Intermediate',
    keywords: ['methods', 'this', 'bind', 'call', 'apply'],
    explanation:
      'A function stored as a property on an object is called a method. Inside a regular method, this refers to the object before the dot at call time. Arrow functions inherit this from their surrounding lexical scope.',
    purpose: 'Attaches behavior directly to objects and avoids binding bugs in callbacks.',
    syntax: 'const timer = {\n  seconds: 0,\n  tick() { this.seconds++; }\n};',
    codeExample: `const tracker = {
  completed: 5,
  completeOne() {
    this.completed += 1;
    return this.completed;
  },
};

console.log("Completed now:", tracker.completeOne());
console.log("Completed now:", tracker.completeOne());`,
    executionSteps: [
      'Calling tracker.completeOne() binds this to tracker.',
      'this.completed increments from 5 to 6, then 7.',
    ],
    expectedOutput: 'Completed now: 6\nCompleted now: 7',
    useCases: ['Stateful service objects, methods inside classes'],
    tips: ['Do not use arrow functions as top-level object methods if you need dynamic this pointing to the object.'],
    commonMistakes: ['Detaching a method (const fn = obj.method; fn()) and losing its this binding.'],
    relatedIds: ['js-classes', 'js-arrow-functions'],
    quiz: {
      id: 'q-js-this',
      question: 'Inside obj.run(), what does the keyword this normally refer to?',
      options: ['obj (the object the method was called on)', 'The global Array prototype', 'Always undefined', 'The previous function argument'],
      correctIndex: 0,
      explanation: 'For a regular method call obj.run(), this refers to obj.',
    },
  },
  {
    id: 'js-classes',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'ES6 Classes & Inheritance',
    subtitle: 'Blueprints for structured objects using constructor, methods, and extends',
    difficulty: 'Intermediate',
    keywords: ['class', 'constructor', 'extends', 'super', 'new'],
    explanation:
      'Classes provide clean syntax for defining blueprints with a constructor, instance methods, and inheritance via extends and super().',
    purpose: 'Organizes complex stateful models cleanly.',
    syntax: 'class Lesson {\n  constructor(title) { this.title = title; }\n}',
    codeExample: `class Topic {
  constructor(title, tech) {
    this.title = title;
    this.tech = tech;
  }
  describe() {
    return \`[\${this.tech.toUpperCase()}] \${this.title}\`;
  }
}

const t = new Topic("CSS Grid", "css");
console.log(t.describe());`,
    executionSteps: [
      'new Topic("CSS Grid", "css") invokes the constructor.',
      't.describe() formats and returns "[CSS] CSS Grid".',
    ],
    expectedOutput: '[CSS] CSS Grid',
    useCases: ['Data models, custom Error subclasses, game entities'],
    tips: ['Always call super(...) before using this inside a subclass constructor.'],
    commonMistakes: ['Calling a class without the new keyword, which throws a TypeError.'],
    relatedIds: ['js-obj-methods-this', 'js-objects-basics'],
    quiz: {
      id: 'q-js-classes',
      question: 'Which special method runs automatically when instantiating a class with new?',
      options: ['constructor', 'init', 'setup', 'create'],
      correctIndex: 0,
      explanation: 'The constructor() method initializes new instances created with new ClassName().',
    },
  },
  {
    id: 'js-map-set',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'Map & Set Collections',
    subtitle: 'Unique value collections (Set) and fast key-value lookups (Map)',
    difficulty: 'Intermediate',
    keywords: ['Map', 'Set', 'unique', 'deduplicate', 'has'],
    explanation:
      'Set automatically stores unique values only—making array deduplication a one-liner ([...new Set(arr)]). Map stores key-value pairs where keys can be any type and lookup .has()/.get() is fast.',
    purpose: 'Deduplicates lists and builds fast lookup indexes.',
    syntax: 'const unique = [...new Set(items)];',
    codeExample: `const visited = new Set(["html-p", "css-grid", "html-p"]);
visited.add("js-variables");

console.log("Unique count:", visited.size);
console.log("Has css-grid?", visited.has("css-grid"));
console.log("List:", JSON.stringify([...visited]));`,
    executionSteps: [
      'Set automatically drops the duplicate "html-p".',
      'visited.add adds "js-variables".',
      'visited.size is 3.',
    ],
    expectedOutput: 'Unique count: 3\nHas css-grid? true\nList: ["html-p","css-grid","js-variables"]',
    useCases: ['Tracking completed/bookmarked IDs, deduplicating tags'],
    tips: ['Use .size on Set and Map (not .length!).'],
    commonMistakes: ['Checking set.length (which is undefined) instead of set.size.'],
    relatedIds: ['js-objects-basics', 'js-arrays-basics'],
    quiz: {
      id: 'q-js-map-set',
      question: 'Which property returns the number of elements in a Set or Map?',
      options: ['.size', '.length', '.count', '.items'],
      correctIndex: 0,
      explanation: 'Set and Map expose .size (unlike Arrays, which use .length).',
    },
  },
  {
    id: 'js-json',
    tech: 'javascript',
    categoryId: 'js-objects',
    categoryName: 'Objects',
    title: 'JSON.stringify() & JSON.parse()',
    subtitle: 'Converting JavaScript data to JSON strings and back safely',
    difficulty: 'Beginner',
    keywords: ['JSON', 'stringify', 'parse', 'serialization', 'storage'],
    explanation:
      'JSON (JavaScript Object Notation) is the universal text format for APIs and localStorage. JSON.stringify() converts an object/array to a string; JSON.parse() turns a JSON string back into live data.',
    purpose: 'Saves structured progress to localStorage and exchanges API payloads.',
    syntax: 'const raw = JSON.stringify(data);\nconst restored = JSON.parse(raw);',
    codeExample: `const progress = { completed: ["html-p", "css-grid"], notes: 2 };
const serialized = JSON.stringify(progress);
const parsed = JSON.parse(serialized);

console.log("JSON String:", serialized);
console.log("Parsed count:", parsed.completed.length);`,
    executionSteps: [
      'JSON.stringify serializes progress into a text string.',
      'JSON.parse reconstructs a fresh JavaScript object from that string.',
    ],
    expectedOutput: 'JSON String: {"completed":["html-p","css-grid"],"notes":2}\nParsed count: 2',
    useCases: ['Saving progress in localStorage, exporting/importing backups, Fetch payloads'],
    tips: ['Always wrap JSON.parse() in try...catch when reading external or user-edited JSON strings.'],
    commonMistakes: ['Using single quotes or trailing commas in JSON—strict JSON requires double quotes and no trailing commas.'],
    relatedIds: ['js-localstorage', 'js-break-continue'],
    quiz: {
      id: 'q-js-json',
      question: 'Which method converts a JavaScript object into a JSON-formatted string?',
      options: ['JSON.stringify()', 'JSON.parse()', 'JSON.encode()', 'Object.toJSON()'],
      correctIndex: 0,
      explanation: 'JSON.stringify() serializes JavaScript values into a valid JSON string.',
    },
  },

  // ==================== 7. DOM MANIPULATION (6 topics) ====================
  {
    id: 'js-dom-select',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'Selecting DOM Elements (querySelector)',
    subtitle: 'Finding elements in the page with CSS selector syntax',
    difficulty: 'Beginner',
    keywords: ['DOM', 'querySelector', 'querySelectorAll', 'getElementById'],
    explanation:
      'document.querySelector(selector) returns the first element matching a CSS selector (or null). document.querySelectorAll(selector) returns a NodeList of all matching elements.',
    purpose: 'Connects JavaScript logic to HTML elements on the page.',
    syntax: 'const btn = document.querySelector(".run-btn");\nconst cards = document.querySelectorAll(".card");',
    codeExample: `<div id="app" style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <h3 class="title">DOM Selector Demo</h3>
  <p class="item">First item</p>
  <p class="item">Second item</p>
</div>
<script>
  const heading = document.querySelector(".title");
  const items = document.querySelectorAll(".item");
  console.log("Heading:", heading.textContent);
  console.log("Items found:", items.length);
</script>`,
    executionSteps: [
      'querySelector(".title") finds the <h3> element.',
      'querySelectorAll(".item") collects both <p> elements into a NodeList.',
    ],
    expectedOutput: 'Heading: DOM Selector Demo\nItems found: 2',
    useCases: ['Attaching listeners, reading inputs, updating UI sections'],
    tips: ['You can call .querySelector() on a parent element to scope searches to just that card or form.'],
    commonMistakes: ['Forgetting the dot (.) for classes or hash (#) for IDs in querySelector().'],
    relatedIds: ['js-dom-text-html', 'js-event-listener'],
    quiz: {
      id: 'q-js-dom-select',
      question: 'What does document.querySelector(".missing") return when no element matches?',
      options: ['null', 'undefined', '[]', 'Throws an Error'],
      correctIndex: 0,
      explanation: 'querySelector() returns null when no matching element exists in the DOM.',
    },
  },
  {
    id: 'js-dom-text-html',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'textContent vs innerHTML',
    subtitle: 'Updating element text safely without introducing XSS risks',
    difficulty: 'Beginner',
    keywords: ['textContent', 'innerHTML', 'XSS', 'security'],
    explanation:
      'textContent updates plain text safely—any < or > characters appear literally and cannot execute scripts. innerHTML parses HTML markup, so NEVER pass untrusted user input directly into innerHTML.',
    purpose: 'Updates dynamic messages securely and cleanly.',
    syntax: 'el.textContent = userInput; // Safe!\nel.innerHTML = "<strong>Saved</strong>"; // Only trusted markup',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <p id="safe"></p>
</div>
<script>
  const untrusted = "<img src=x onerror=alert(1)>Hello";
  document.getElementById("safe").textContent = untrusted;
  console.log("Rendered safely as plain text via textContent.");
</script>`,
    executionSteps: [
      'Assigns untrusted string containing HTML tags to .textContent.',
      'Browser escapes and displays it literally without executing HTML.',
    ],
    expectedOutput: 'Displays the raw string harmlessly on the page and logs confirmation.',
    useCases: ['Rendering user notes, search queries, quiz feedback'],
    tips: ['Default to .textContent whenever displaying text—it is both faster and immune to XSS injection.'],
    commonMistakes: ['Inserting user-submitted strings into .innerHTML, creating security vulnerabilities.'],
    relatedIds: ['js-dom-select', 'js-dom-create'],
    quiz: {
      id: 'q-js-dom-text',
      question: 'Which property should you use when inserting user-provided text to prevent HTML/script injection?',
      options: ['textContent', 'innerHTML', 'outerHTML', 'insertAdjacentHTML'],
      correctIndex: 0,
      explanation: 'textContent treats its value strictly as plain text and never parses HTML or scripts.',
    },
  },
  {
    id: 'js-dom-attributes',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'Attributes & dataset (data-*)',
    subtitle: 'Reading and updating HTML attributes and custom data-* attributes',
    difficulty: 'Beginner',
    keywords: ['getAttribute', 'setAttribute', 'dataset', 'data-'],
    explanation:
      'Use getAttribute/setAttribute/removeAttribute for standard attributes like aria-expanded or disabled, and use element.dataset to read/write custom data-* attributes cleanly.',
    purpose: 'Links UI elements to topic IDs, ARIA states, and metadata.',
    syntax: 'const id = btn.dataset.topicId;\nbtn.setAttribute("aria-expanded", "true");',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <button id="cardBtn" data-topic-id="html-div" data-tech="html" style="padding:8px 14px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600;">
    Inspect Dataset
  </button>
</div>
<script>
  const btn = document.getElementById("cardBtn");
  console.log("Topic ID:", btn.dataset.topicId);
  console.log("Tech:", btn.dataset.tech);
  btn.setAttribute("aria-pressed", "true");
</script>`,
    executionSteps: [
      'Reads data-topic-id as camelCase btn.dataset.topicId.',
      'Updates aria-pressed using setAttribute.',
    ],
    expectedOutput: 'Topic ID: html-div\nTech: html',
    useCases: ['Event delegation with data-id buttons', 'Toggling aria-expanded states'],
    tips: ['Hyphenated data-topic-id becomes camelCase dataset.topicId in JavaScript.'],
    commonMistakes: ['Looking for dataset["topic-id"] instead of dataset.topicId.'],
    relatedIds: ['js-dom-classes', 'js-event-delegation'],
    quiz: {
      id: 'q-js-dataset',
      question: 'How do you access data-lesson-id="css-grid" on an element el via dataset?',
      options: ['el.dataset.lessonId', 'el.dataset.lesson-id', 'el.data.lessonId', 'el.attributes.lessonId'],
      correctIndex: 0,
      explanation: 'HTML data-* attribute names convert from kebab-case to camelCase on element.dataset.',
    },
  },
  {
    id: 'js-dom-classes',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'classList & Inline Styles',
    subtitle: 'Adding, removing, and toggling CSS classes cleanly via classList',
    difficulty: 'Beginner',
    keywords: ['classList', 'toggle', 'add', 'remove', 'contains', 'style'],
    explanation:
      'element.classList gives you .add(), .remove(), .toggle(), and .contains() to swap pre-written CSS classes cleanly without cluttering inline styles.',
    purpose: 'Drives active tabs, open drawers, theme toggles, and validation highlights.',
    syntax: 'panel.classList.toggle("is-open");',
    codeExample: `<style>
  body { background:#0d1117; color:#f8fafc; font-family:sans-serif; padding:16px; }
  .box { padding:14px; border:1px solid #1e293b; border-radius:8px; margin-bottom:10px; }
  .active { border-color:#64ffda; background:#0d1326; color:#64ffda; }
</style>
<div id="box" class="box">Toggle my active class!</div>
<button id="toggleBtn" style="padding:8px 14px; background:#6366f1; color:#fff; border:none; border-radius:6px; cursor:pointer;">Toggle Active</button>
<script>
  const box = document.getElementById("box");
  document.getElementById("toggleBtn").addEventListener("click", () => {
    box.classList.toggle("active");
    console.log("Has active class?", box.classList.contains("active"));
  });
</script>`,
    executionSteps: [
      'Clicking the button toggles the .active CSS class on #box.',
      'classList.contains checks whether .active is currently present.',
    ],
    expectedOutput: 'Toggles the cyan border and background on each click and logs true/false.',
    useCases: ['Active navigation tabs, modal visibility, error states'],
    tips: ['You can pass a boolean second argument: el.classList.toggle("active", isActive).'],
    commonMistakes: ['Overwriting element.className = "..." directly and wiping out existing classes.'],
    relatedIds: ['js-dom-attributes', 'js-event-listener'],
    quiz: {
      id: 'q-js-classlist',
      question: 'Which classList method adds a class if missing and removes it if already present?',
      options: ['classList.toggle()', 'classList.swap()', 'classList.flip()', 'classList.switch()'],
      correctIndex: 0,
      explanation: 'classList.toggle("name") adds or removes the class depending on its current presence.',
    },
  },
  {
    id: 'js-dom-create',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'Creating, Inserting & Removing Nodes',
    subtitle: 'Building elements safely with createElement, append, and remove',
    difficulty: 'Intermediate',
    keywords: ['createElement', 'append', 'prepend', 'remove', 'DocumentFragment'],
    explanation:
      'document.createElement(tag) builds new DOM nodes cleanly. Configure textContent and classes, then insert them with .append() or .prepend()—or batch multiple inserts with DocumentFragment.',
    purpose: 'Dynamically renders list rows, notifications, and cards.',
    syntax: 'const li = document.createElement("li");\nli.textContent = "New Item";\nlist.append(li);',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <ul id="items"></ul>
</div>
<script>
  const ul = document.getElementById("items");
  const frag = document.createDocumentFragment();
  ["HTML", "CSS", "JavaScript"].forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    frag.append(li);
  });
  ul.append(frag);
  console.log("Inserted", ul.children.length, "items.");
</script>`,
    executionSteps: [
      'Creates a lightweight off-DOM DocumentFragment.',
      'Builds three <li> nodes with safe textContent.',
      'Appends all three into <ul> in a single DOM operation.',
    ],
    expectedOutput: 'Renders three list items and logs "Inserted 3 items.".',
    useCases: ['Rendering filtered lists, toast notifications, chat messages'],
    tips: ['Using DocumentFragment avoids triggering repeated page reflows when adding many items.'],
    commonMistakes: ['Re-inserting the same node without cloning moves it instead of duplicating it.'],
    relatedIds: ['js-dom-text-html', 'html-template'],
    quiz: {
      id: 'q-js-dom-create',
      question: 'Why is DocumentFragment useful when inserting 100 new <li> items into a list?',
      options: [
        'It batches the nodes offscreen so the browser performs only one DOM insertion',
        'It automatically styles the list with CSS Grid',
        'It persists nodes to localStorage',
        'It converts HTML into JSON',
      ],
      correctIndex: 0,
      explanation: 'Appending nodes to a DocumentFragment first lets you insert the entire batch into the live DOM in one step.',
    },
  },
  {
    id: 'js-dom-traversal',
    tech: 'javascript',
    categoryId: 'js-dom',
    categoryName: 'DOM Manipulation',
    title: 'DOM Traversal (parent, children & closest)',
    subtitle: 'Navigating up and across the DOM tree with closest() and children',
    difficulty: 'Intermediate',
    keywords: ['closest', 'parentElement', 'children', 'nextElementSibling'],
    explanation:
      'element.closest(selector) walks upward from an element to find the nearest matching ancestor (essential for event delegation!). Use .children and .nextElementSibling to navigate element nodes without text-node surprises.',
    purpose: 'Finds enclosing cards or rows cleanly when handling clicks.',
    syntax: 'const card = event.target.closest(".lesson-card");',
    codeExample: `<div class="card" data-id="css-flex" style="font-family:sans-serif; padding:16px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">
  <h4>Flexbox</h4>
  <button id="innerBtn" style="padding:6px 12px; background:#64ffda; color:#010409; border:none; border-radius:6px; cursor:pointer;">Find Parent Card</button>
</div>
<script>
  const btn = document.getElementById("innerBtn");
  const card = btn.closest(".card");
  console.log("Closest card ID:", card?.dataset.id);
</script>`,
    executionSteps: [
      'Starts at #innerBtn.',
      '.closest(".card") walks up to the enclosing .card div.',
      'Reads card.dataset.id ("css-flex").',
    ],
    expectedOutput: 'Closest card ID: css-flex',
    useCases: ['Handling clicks on icons inside buttons or cards'],
    tips: ['Prefer .parentElement and .children over .parentNode and .childNodes so whitespace text nodes do not get in the way.'],
    commonMistakes: ['Checking event.target directly without .closest() when clicking an SVG icon inside a button.'],
    relatedIds: ['js-event-delegation', 'js-dom-select'],
    quiz: {
      id: 'q-js-traversal',
      question: 'Which DOM method finds the nearest ancestor element (including itself) matching a CSS selector?',
      options: ['element.closest(selector)', 'element.nearest(selector)', 'element.parent(selector)', 'element.querySelector(selector)'],
      correctIndex: 0,
      explanation: 'closest(selector) traverses upward through ancestors until it finds a match or returns null.',
    },
  },

  // ==================== 8. EVENTS (6 topics) ====================
  {
    id: 'js-event-listener',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'addEventListener & Event Object',
    subtitle: 'Attaching clean, removable event handlers and reading event details',
    difficulty: 'Beginner',
    keywords: ['addEventListener', 'removeEventListener', 'event', 'click'],
    explanation:
      'addEventListener(type, handler) attaches one or more listeners cleanly without overwriting existing handlers (unlike onclick = ...). Every listener receives an Event object containing target, type, and key details.',
    purpose: 'Responds to user clicks, inputs, scrolling, and keyboard actions.',
    syntax: 'btn.addEventListener("click", (event) => { ... });',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <button id="run" style="padding:8px 14px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Trigger Event</button>
</div>
<script>
  const btn = document.getElementById("run");
  btn.addEventListener("click", (e) => {
    console.log("Event type:", e.type, "| Target tag:", e.currentTarget.tagName);
  });
</script>`,
    executionSteps: [
      'Registers a click listener on #run.',
      'When clicked, logs e.type ("click") and e.currentTarget.tagName ("BUTTON").',
    ],
    expectedOutput: 'Logs "Event type: click | Target tag: BUTTON" when clicked.',
    useCases: ['All interactive buttons, shortcuts, and controls'],
    tips: ['Avoid inline HTML onclick="..." attributes in large apps; use addEventListener in JS modules instead.'],
    commonMistakes: ['Passing an anonymous inline function if you later need removeEventListener()—save a named reference instead.'],
    relatedIds: ['js-event-bubbling', 'js-event-delegation'],
    quiz: {
      id: 'q-js-event-listener',
      question: 'Why is addEventListener() preferred over setting element.onclick = fn?',
      options: [
        'addEventListener allows multiple listeners on the same event without overwriting earlier ones',
        'onclick does not work on <button>',
        'addEventListener skips the Event object',
        'onclick only works on mobile',
      ],
      correctIndex: 0,
      explanation: 'Assigning .onclick replaces any previous handler, whereas addEventListener lets multiple handlers coexist.',
    },
  },
  {
    id: 'js-event-bubbling',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'Event Bubbling & stopPropagation',
    subtitle: 'How events travel up the DOM tree and when to stop them',
    difficulty: 'Intermediate',
    keywords: ['bubbling', 'capturing', 'stopPropagation', 'event flow'],
    explanation:
      'When you click a button inside a card, the click event fires on the button first and then "bubbles" upward through its parent card, body, and document. Call event.stopPropagation() when a nested button click should not trigger its parent card’s click handler.',
    purpose: 'Explains nested click behavior and enables event delegation.',
    syntax: 'innerBtn.addEventListener("click", (e) => {\n  e.stopPropagation();\n});',
    codeExample: `<div id="card" style="font-family:sans-serif; padding:18px; background:#0d1326; border:1px solid #1e293b; border-radius:8px; color:#f8fafc;">
  Parent Card (click me)
  <button id="bookmark" style="margin-left:12px; padding:6px 12px; background:#64ffda; color:#010409; border:none; border-radius:6px; cursor:pointer;">Bookmark (stops bubble)</button>
</div>
<script>
  document.getElementById("card").addEventListener("click", () => console.log("Card clicked!"));
  document.getElementById("bookmark").addEventListener("click", (e) => {
    e.stopPropagation();
    console.log("Bookmark clicked without triggering card!");
  });
</script>`,
    executionSteps: [
      'Clicking the card logs "Card clicked!".',
      'Clicking the Bookmark button calls e.stopPropagation(), preventing the card listener from firing.',
    ],
    expectedOutput: 'Bookmark click logs only the bookmark message; card click logs card message.',
    useCases: ['Bookmark buttons inside clickable lesson cards'],
    tips: ['Remember target is the deepest clicked element, while currentTarget is the element owning the listener.'],
    commonMistakes: ['Confusing stopPropagation() (stops bubbling) with preventDefault() (stops default browser action like form submit).'],
    relatedIds: ['js-event-delegation', 'js-form-events'],
    quiz: {
      id: 'q-js-bubbling',
      question: 'Which method stops an event from bubbling up to ancestor elements?',
      options: ['event.stopPropagation()', 'event.preventDefault()', 'event.cancel()', 'event.pause()'],
      correctIndex: 0,
      explanation: 'stopPropagation() stops further upward bubbling in the DOM tree without cancelling default link/form actions.',
    },
  },
  {
    id: 'js-event-delegation',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'Event Delegation',
    subtitle: 'Handling clicks across dozens of dynamic items with one parent listener',
    difficulty: 'Intermediate',
    keywords: ['event delegation', 'closest', 'performance', 'dynamic'],
    explanation:
      'Instead of attaching 100 separate click listeners to 100 list buttons, attach ONE listener to their parent container and use event.target.closest("button") to detect which item was clicked—even for items added later!',
    purpose: 'Reduces memory usage and automatically supports dynamically rendered items.',
    syntax: 'list.addEventListener("click", (e) => {\n  const btn = e.target.closest("[data-id]");\n  if (!btn) return;\n});',
    codeExample: `<ul id="topic-list" style="font-family:sans-serif; list-style:none; padding:16px; background:#0d1117; color:#f8fafc; display:flex; gap:8px;">
  <li><button data-id="html-p" style="padding:8px 12px; background:#0d1326; color:#64ffda; border:1px solid #1e293b; border-radius:6px; cursor:pointer;">&lt;p&gt;</button></li>
  <li><button data-id="css-grid" style="padding:8px 12px; background:#0d1326; color:#64ffda; border:1px solid #1e293b; border-radius:6px; cursor:pointer;">Grid</button></li>
</ul>
<script>
  document.getElementById("topic-list").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    console.log("Delegated click for:", btn.dataset.id);
  });
</script>`,
    executionSteps: [
      'Single listener attached to #topic-list.',
      'Clicking any button inside delegates to e.target.closest("button[data-id]").',
    ],
    expectedOutput: 'Logs the clicked button’s data-id using one shared parent listener.',
    useCases: ['Search result lists, quiz option groups, dynamic tables'],
    tips: ['Always guard with if (!btn) return; so clicks on empty padding inside the parent do nothing.'],
    commonMistakes: ['Checking e.target directly—if a button contains a <span> or <svg>, e.target will be that inner child!'],
    relatedIds: ['js-event-bubbling', 'js-dom-traversal'],
    quiz: {
      id: 'q-js-delegation',
      question: 'Why is event delegation paired with event.target.closest()?',
      options: [
        'It ensures clicks on nested icons/spans inside a button still resolve to the button itself',
        'It disables event bubbling',
        'It creates one listener per child automatically',
        'It prevents page scrolling',
      ],
      correctIndex: 0,
      explanation: 'closest("button") handles clicks anywhere inside the button, including nested icons or spans.',
    },
  },
  {
    id: 'js-form-events',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'Form Events (submit, input, change)',
    subtitle: 'Validating forms cleanly and preventing unwanted page reloads',
    difficulty: 'Beginner',
    keywords: ['submit', 'input', 'change', 'preventDefault', 'FormData'],
    explanation:
      'submit fires when a form is submitted—call event.preventDefault() to handle it in JS without reloading the page. input fires immediately on every keystroke, while change fires once an input loses focus or a select changes.',
    purpose: 'Powers live search, instant validation, and SPA contact forms.',
    syntax: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const data = new FormData(form);\n});',
    codeExample: `<form id="searchForm" style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <input name="q" placeholder="Type to search..." style="padding:8px; background:#0d1326; color:#f8fafc; border:1px solid #334155; border-radius:6px;">
  <button type="submit" style="padding:8px 14px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600;">Go</button>
</form>
<script>
  const form = document.getElementById("searchForm");
  form.q.addEventListener("input", (e) => console.log("Live typing:", e.target.value));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Submitted query:", new FormData(form).get("q"));
  });
</script>`,
    executionSteps: [
      'input event logs each character as the user types.',
      'submit calls e.preventDefault() and reads FormData cleanly.',
    ],
    expectedOutput: 'Logs live input keystrokes and handles form submit without page reload.',
    useCases: ['Contact forms, live search boxes, filters'],
    tips: ['new FormData(form) reads all named inputs cleanly in one object.'],
    commonMistakes: ['Forgetting e.preventDefault() inside submit, causing the page to reload and lose state.'],
    relatedIds: ['html-form', 'js-event-listener'],
    quiz: {
      id: 'q-js-form-events',
      question: 'Which event fires immediately on every keystroke inside a text input?',
      options: ['input', 'change', 'submit', 'blur'],
      correctIndex: 0,
      explanation: 'The input event fires synchronously whenever the value of an <input> or <textarea> changes.',
    },
  },
  {
    id: 'js-keyboard-mouse',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'Keyboard & Mouse Events',
    subtitle: 'Building shortcuts like Ctrl+K and Escape handling with keydown',
    difficulty: 'Intermediate',
    keywords: ['keydown', 'keyup', 'ctrlKey', 'metaKey', 'Escape'],
    explanation:
      'keydown fires when a key is pressed and exposes event.key (e.g., "k", "Escape", "Enter") along with modifier flags (event.ctrlKey, event.metaKey for Cmd on Mac, event.shiftKey).',
    purpose: 'Adds global search shortcuts (Ctrl+K) and accessible keyboard controls.',
    syntax: 'if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); }',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <input id="keybox" placeholder="Click here & press keys..." style="padding:8px 12px; background:#0d1326; color:#f8fafc; border:1px solid #334155; border-radius:6px;">
</div>
<script>
  document.getElementById("keybox").addEventListener("keydown", (e) => {
    console.log("Key:", e.key, "| Ctrl/Cmd:", e.ctrlKey || e.metaKey);
  });
</script>`,
    executionSteps: [
      'Listens for keydown inside #keybox.',
      'Logs the pressed key name and whether Ctrl or Cmd was held.',
    ],
    expectedOutput: 'Logs pressed keys and modifier flags in real time.',
    useCases: ['Ctrl+K universal search, Escape to close modals, arrow-key navigation'],
    tips: ['Always support both e.ctrlKey (Windows/Linux) and e.metaKey (macOS Cmd) for shortcuts!'],
    commonMistakes: ['Using the deprecated e.keyCode instead of the readable e.key property.'],
    relatedIds: ['js-event-listener', 'js-debounce-throttle'],
    quiz: {
      id: 'q-js-keyboard',
      question: 'Which Event property gives a clean human-readable key name like "Escape" or "Enter"?',
      options: ['event.key', 'event.keyCode', 'event.char', 'event.button'],
      correctIndex: 0,
      explanation: 'event.key returns standard key strings like "Enter", "Escape", and "ArrowDown".',
    },
  },
  {
    id: 'js-debounce-throttle',
    tech: 'javascript',
    categoryId: 'js-events',
    categoryName: 'Events',
    title: 'Debouncing & Throttling',
    subtitle: 'Keeping search inputs and scroll handlers fast under rapid events',
    difficulty: 'Intermediate',
    keywords: ['debounce', 'throttle', 'performance', 'search', 'setTimeout'],
    explanation:
      'Debouncing waits until a user pauses typing (e.g., 200ms) before running an expensive search, cancelling earlier pending timers with clearTimeout().',
    purpose: 'Keeps search responsive and avoids wasted computation on every keystroke.',
    syntax: 'clearTimeout(timer);\ntimer = setTimeout(() => runSearch(q), 200);',
    codeExample: `function debounce(fn, delay = 250) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const search = debounce((term) => console.log("Searching for:", term), 150);
search("h");
search("ht");
search("html"); // Only this final call runs after 150ms!`,
    executionSteps: [
      'Each rapid search() call clears the previous timer.',
      'After 150ms of quiet, only "html" executes.',
    ],
    expectedOutput: 'Searching for: html',
    useCases: ['Universal search inputs, window resize handlers'],
    tips: ['Debouncing combines closures + setTimeout + clearTimeout.'],
    commonMistakes: ['Forgetting clearTimeout(timerId), which runs every queued call instead of only the last one.'],
    relatedIds: ['js-timers', 'js-closures'],
    quiz: {
      id: 'q-js-debounce',
      question: 'What does debouncing a search input accomplish?',
      options: [
        'Waits until the user stops typing for a short delay before executing the search',
        'Sorts search results alphabetically',
        'Clears localStorage',
        'Blocks all keyboard events',
      ],
      correctIndex: 0,
      explanation: 'Debouncing delays execution until rapid bursts of input settle, saving CPU and network work.',
    },
  },

  // ==================== 9. ASYNC JAVASCRIPT (6 topics) ====================
  {
    id: 'js-timers',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'Timers (setTimeout & setInterval)',
    subtitle: 'Scheduling delayed one-off tasks and recurring intervals safely',
    difficulty: 'Beginner',
    keywords: ['setTimeout', 'setInterval', 'clearTimeout', 'clearInterval'],
    explanation:
      'setTimeout(fn, ms) runs a function once after at least ms milliseconds. setInterval(fn, ms) repeats periodically until clearInterval(id) stops it.',
    purpose: 'Runs countdowns, toast auto-dismiss, and debounced delays.',
    syntax: 'const id = setTimeout(() => console.log("Ready"), 300);',
    codeExample: `console.log("1. Start");

setTimeout(() => {
  console.log("3. Delayed callback (100ms)");
}, 100);

console.log("2. Synchronous line finishes first");`,
    executionSteps: [
      'Logs "1. Start" synchronously.',
      'Schedules the timer callback and continues immediately.',
      'Logs "2. Synchronous line..." before the 100ms timer fires.',
    ],
    expectedOutput: '1. Start\n2. Synchronous line finishes first\n3. Delayed callback (100ms)',
    useCases: ['Debouncing, auto-dismissing notices, countdown timers'],
    tips: ['Always store timer IDs and clean them up when components unmount or modals close.'],
    commonMistakes: ['Expecting setTimeout(fn, 0) to run before synchronous code below it.'],
    relatedIds: ['js-event-loop', 'js-debounce-throttle'],
    quiz: {
      id: 'q-js-timers',
      question: 'In what order do console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C"); print?',
      options: ['A, C, B', 'A, B, C', 'B, A, C', 'C, B, A'],
      correctIndex: 0,
      explanation: 'Even with a 0ms delay, setTimeout queues the callback onto the task queue until synchronous code finishes.',
    },
  },
  {
    id: 'js-event-loop',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'Callbacks & The Event Loop',
    subtitle: 'How single-threaded JavaScript coordinates Call Stack, Microtasks, and Tasks',
    difficulty: 'Intermediate',
    keywords: ['event loop', 'call stack', 'microtask', 'task queue'],
    explanation:
      'JavaScript executes one synchronous frame at a time on the Call Stack. Once the stack clears, the Event Loop drains all Promise microtasks before picking the next timer/UI macrotask.',
    purpose: 'Explains why Promises resolve before setTimeout callbacks.',
    syntax: 'Promise.resolve().then(...) // Microtask (runs before setTimeout)',
    codeExample: `console.log("1. Sync start");
setTimeout(() => console.log("4. Macrotask (setTimeout)"), 0);
Promise.resolve().then(() => console.log("3. Microtask (Promise)"));
console.log("2. Sync end");`,
    executionSteps: [
      'Synchronous logs 1 and 2 run immediately on the Call Stack.',
      'Promise.then runs next from the Microtask queue (3).',
      'setTimeout runs last from the Macrotask queue (4).',
    ],
    expectedOutput: '1. Sync start\n2. Sync end\n3. Microtask (Promise)\n4. Macrotask (setTimeout)',
    useCases: ['Debugging async execution order and smooth UI responsiveness'],
    tips: ['Avoid long blocking loops on the main thread so animations and clicks stay responsive.'],
    commonMistakes: ['Assuming setTimeout(..., 0) runs before resolved Promise .then() callbacks.'],
    relatedIds: ['js-timers', 'js-promises'],
    quiz: {
      id: 'q-js-event-loop',
      question: 'Which queue is drained first after synchronous code finishes?',
      options: ['The Microtask queue (Promises)', 'The Timer macrotask queue', 'CSS animations', 'LocalStorage'],
      correctIndex: 0,
      explanation: 'The Event Loop empties the entire Microtask queue (Promise callbacks) before taking the next macrotask.',
    },
  },
  {
    id: 'js-promises',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'Promises (.then, .catch, .finally)',
    subtitle: 'Representing future async results cleanly without callback nesting',
    difficulty: 'Intermediate',
    keywords: ['Promise', 'resolve', 'reject', 'then', 'catch', 'finally'],
    explanation:
      'A Promise represents an eventual async outcome in one of three states: pending, fulfilled (resolved), or rejected. Chain .then() for success, .catch() for errors, and .finally() for cleanup.',
    purpose: 'Replaces deeply nested callbacks with composable async chains.',
    syntax: 'fetchData().then(res => ...).catch(err => ...).finally(() => done());',
    codeExample: `function loadLesson(id) {
  return new Promise((resolve, reject) => {
    if (!id) reject(new Error("Missing lesson ID"));
    else resolve({ id, status: "ready" });
  });
}

loadLesson("js-promises")
  .then((data) => console.log("Loaded:", JSON.stringify(data)))
  .catch((err) => console.error(err.message))
  .finally(() => console.log("Cleanup finished."));`,
    executionSteps: [
      'loadLesson creates and resolves a Promise with { id, status }.',
      '.then() logs the resolved object.',
      '.finally() runs regardless of success or failure.',
    ],
    expectedOutput: 'Loaded: {"id":"js-promises","status":"ready"}\nCleanup finished.',
    useCases: ['Wrapping async APIs, loading loaders cleanly in .finally()'],
    tips: ['Always attach a .catch() or use try/catch with await so errors never go unhandled.'],
    commonMistakes: ['Forgetting to return the inner Promise inside a .then() chain.'],
    relatedIds: ['js-async-await', 'js-promise-all'],
    quiz: {
      id: 'q-js-promises',
      question: 'What are the three possible states of a JavaScript Promise?',
      options: ['pending, fulfilled, rejected', 'started, paused, stopped', 'open, closed, error', 'waiting, done, null'],
      correctIndex: 0,
      explanation: 'Every Promise starts pending and settles into either fulfilled or rejected.',
    },
  },
  {
    id: 'js-async-await',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'async / await & Error Handling',
    subtitle: 'Writing asynchronous Promise code that reads like clean synchronous steps',
    difficulty: 'Intermediate',
    keywords: ['async', 'await', 'try', 'catch', 'Promise'],
    explanation:
      'Marking a function async lets you pause inside it with await until a Promise settles. Wrap awaited calls in try...catch to handle rejections cleanly.',
    purpose: 'Makes multi-step async workflows easy to read, debug, and maintain.',
    syntax: 'async function run() {\n  try { const res = await task(); } catch (err) { ... }\n}',
    codeExample: `const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function runSequence() {
  try {
    console.log("Step 1: Fetching...");
    await wait(80);
    console.log("Step 2: Completed cleanly!");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

runSequence();`,
    executionSteps: [
      'Logs Step 1 immediately.',
      'await wait(80) pauses runSequence without blocking the browser.',
      'Resumes after 80ms and logs Step 2.',
    ],
    expectedOutput: 'Step 1: Fetching...\nStep 2: Completed cleanly!',
    useCases: ['Fetching API data, sequential animations, form submissions'],
    tips: ['An async function ALWAYS returns a Promise, even if it returns a plain value.'],
    commonMistakes: ['Forgetting await before an async call, getting a pending Promise instead of the data.'],
    relatedIds: ['js-promises', 'js-fetch', 'js-promise-all'],
    quiz: {
      id: 'q-js-async-await',
      question: 'What does an async function always return?',
      options: ['A Promise', 'A synchronous string', 'An Array', 'undefined'],
      correctIndex: 0,
      explanation: 'Any function declared with async automatically wraps its return value in a Promise.',
    },
  },
  {
    id: 'js-fetch',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'Fetch API & HTTP Status Checks',
    subtitle: 'Requesting JSON data safely and checking response.ok',
    difficulty: 'Intermediate',
    keywords: ['fetch', 'HTTP', 'response.ok', 'json', 'API'],
    explanation:
      'fetch(url) initiates a network request and resolves to a Response object. Crucially, fetch only rejects on network failure—NOT on 404 or 500 HTTP statuses—so always check if (!res.ok) throw new Error(...).',
    purpose: 'Communicates with REST APIs and loads external JSON datasets.',
    syntax: 'const res = await fetch(url);\nif (!res.ok) throw new Error(`HTTP ${res.status}`);\nconst data = await res.json();',
    codeExample: `// Demonstrating safe Fetch response validation pattern
async function parseMockResponse(ok, status, body) {
  if (!ok) {
    throw new Error(\`Request failed with HTTP \${status}\`);
  }
  return JSON.parse(body);
}

(async () => {
  try {
    const data = await parseMockResponse(true, 200, '{"platform":"Tag Web"}');
    console.log("Fetched:", data.platform);
    await parseMockResponse(false, 404, "");
  } catch (err) {
    console.log("Caught HTTP error:", err.message);
  }
})();`,
    executionSteps: [
      'First call succeeds with HTTP 200 and parses JSON.',
      'Second call sees ok: false (HTTP 404) and throws an explicit Error.',
      'catch handles the error cleanly.',
    ],
    expectedOutput: 'Fetched: Tag Web\nCaught HTTP error: Request failed with HTTP 404',
    useCases: ['Loading JSON datasets, submitting contact APIs'],
    tips: ['Remember calling res.json() is itself asynchronous and must be awaited!'],
    commonMistakes: ['Assuming fetch() automatically throws on 404/500 responses without checking res.ok.'],
    relatedIds: ['js-async-await', 'js-json'],
    quiz: {
      id: 'q-js-fetch',
      question: 'What happens when fetch() receives an HTTP 404 Not Found response from a server?',
      options: [
        'It resolves normally with response.ok === false, so you must check response.ok yourself',
        'It automatically rejects into catch()',
        'It retries 3 times automatically',
        'It returns null',
      ],
      correctIndex: 0,
      explanation: 'fetch() only rejects on network failures; HTTP 4xx/5xx responses resolve with response.ok === false.',
    },
  },
  {
    id: 'js-promise-all',
    tech: 'javascript',
    categoryId: 'js-async',
    categoryName: 'Async JavaScript',
    title: 'Promise.all & Promise.allSettled',
    subtitle: 'Running multiple independent async operations concurrently',
    difficulty: 'Advanced',
    keywords: ['Promise.all', 'Promise.allSettled', 'concurrency', 'parallel'],
    explanation:
      'Instead of awaiting independent requests one after another, Promise.all([p1, p2]) runs them in parallel and resolves when all succeed (or rejects on first error). Promise.allSettled() waits for all to finish and gives each outcome individually.',
    purpose: 'Cuts loading times by running independent async tasks concurrently.',
    syntax: 'const [html, css] = await Promise.all([load("html"), load("css")]);',
    codeExample: `const task = (name, ms) =>
  new Promise((res) => setTimeout(() => res(name + " ready"), ms));

async function loadAll() {
  const results = await Promise.all([
    task("HTML", 40),
    task("CSS", 60),
    task("JS", 20),
  ]);
  console.log("All loaded:", JSON.stringify(results));
}

loadAll();`,
    executionSteps: [
      'Launches all three tasks simultaneously.',
      'Total wait is ~60ms (the slowest task) instead of 40+60+20 = 120ms.',
      'Preserves input order in the returned results array.',
    ],
    expectedOutput: 'All loaded: ["HTML ready","CSS ready","JS ready"]',
    useCases: ['Loading multiple datasets in parallel on startup'],
    tips: ['Use Promise.allSettled() when one failed request should not cancel the other successful ones (like admin email + optional auto-reply!).'],
    commonMistakes: ['Using sequential await inside a for loop when tasks do not depend on each other.'],
    relatedIds: ['js-async-await', 'js-promises'],
    quiz: {
      id: 'q-js-promise-all',
      question: 'Which combinator waits for all Promises to finish and reports each fulfilled or rejected status without failing fast?',
      options: ['Promise.allSettled()', 'Promise.all()', 'Promise.race()', 'Promise.any()'],
      correctIndex: 0,
      explanation: 'Promise.allSettled() never short-circuits on rejection and returns status objects for every Promise.',
    },
  },

  // ==================== 10. BROWSER APIs (6 topics) ====================
  {
    id: 'js-localstorage',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'Web Storage (localStorage & sessionStorage)',
    subtitle: 'Persisting bookmarks, progress, and preferences in the browser',
    difficulty: 'Beginner',
    keywords: ['localStorage', 'sessionStorage', 'storage', 'persist'],
    explanation:
      'localStorage saves key-value strings across browser restarts on the same origin, while sessionStorage clears when the tab closes. Serialize objects with JSON.stringify() and read safely inside try...catch.',
    purpose: 'Powers Tag Web’s account-free Personal Learning Space.',
    syntax: 'localStorage.setItem("key", JSON.stringify(obj));',
    codeExample: `// Safe storage wrapper pattern (works even in restricted sandboxes)
const memoryFallback = new Map();
function saveSetting(key, value) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(key, raw);
  } catch {
    memoryFallback.set(key, raw);
  }
  console.log("Saved", key, "->", raw);
}

saveSetting("tagweb_pref", { sound: false, track: "js" });`,
    executionSteps: [
      'Serializes the preference object to JSON.',
      'Attempts localStorage.setItem inside try...catch with a clean fallback.',
    ],
    expectedOutput: 'Saved tagweb_pref -> {"sound":false,"track":"js"}',
    useCases: ['Bookmarks, completed lessons, user notes, theme preferences'],
    tips: ['Never store passwords or secret tokens in localStorage, and wrap storage calls in try...catch in case private browsing or sandboxes restrict access.'],
    commonMistakes: ['Passing a raw object to localStorage.setItem without JSON.stringify, storing "[object Object]".'],
    relatedIds: ['js-json', 'js-break-continue'],
    quiz: {
      id: 'q-js-localstorage',
      question: 'What happens if you pass a plain JS object directly to localStorage.setItem("k", obj) without JSON.stringify?',
      options: [
        'It converts to the unusable string "[object Object]"',
        'Browser automatically serializes it cleanly',
        'It converts it to a Map',
        'It saves as binary',
      ],
      correctIndex: 0,
      explanation: 'Web Storage only stores strings, so objects must be converted with JSON.stringify().',
    },
  },
  {
    id: 'js-url-api',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'URL & URLSearchParams API',
    subtitle: 'Parsing paths, query strings, and building shareable lesson links',
    difficulty: 'Beginner',
    keywords: ['URL', 'URLSearchParams', 'query string', 'pathname'],
    explanation:
      'new URL(str) and new URLSearchParams(query) parse and build URLs safely without fragile string splitting or regex.',
    purpose: 'Drives routing, query filters, and shareable lesson URLs.',
    syntax: 'const url = new URL("https://tag-web.is-cool.dev/?topic=css-grid");\nurl.searchParams.get("topic");',
    codeExample: `const url = new URL("https://tag-web.is-cool.dev/lesson/js/js-url-api?mode=practice");

console.log("Pathname:", url.pathname);
console.log("Mode param:", url.searchParams.get("mode"));
url.searchParams.set("ref", "share");
console.log("Updated URL:", url.toString());`,
    executionSteps: [
      'Parses a full URL string with new URL().',
      'Reads pathname and the "mode" query parameter.',
      'Adds ref=share cleanly using searchParams.set().',
    ],
    expectedOutput: 'Pathname: /lesson/js/js-url-api\nMode param: practice\nUpdated URL: https://tag-web.is-cool.dev/lesson/js/js-url-api?mode=practice&ref=share',
    useCases: ['SPA query filters, copyable lesson links, URL validation'],
    tips: ['URLSearchParams automatically handles percent-encoding of spaces and special characters.'],
    commonMistakes: ['Concatenating ?key=val strings manually and accidentally creating double ?? characters.'],
    relatedIds: ['js-history-api', 'js-strings'],
    quiz: {
      id: 'q-js-url',
      question: 'Which browser API safely parses and modifies ?key=value query parameters?',
      options: ['URLSearchParams', 'JSON.parse', 'DocumentFragment', 'FormData'],
      correctIndex: 0,
      explanation: 'URLSearchParams provides .get(), .set(), .delete(), and automatic URL encoding.',
    },
  },
  {
    id: 'js-history-api',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'History API (pushState & popstate)',
    subtitle: 'Updating browser URLs smoothly and supporting Back/Forward navigation',
    difficulty: 'Intermediate',
    keywords: ['history', 'pushState', 'popstate', 'SPA', 'routing'],
    explanation:
      'window.history.pushState(state, "", url) updates the URL bar without reloading the page. Listening to window "popstate" keeps single-page apps synced when the user clicks Back or Forward.',
    purpose: 'Enables fast client-side routing with working Back/Forward buttons and direct URLs.',
    syntax: 'history.pushState({}, "", "/lesson/html/html-p");\nwindow.addEventListener("popstate", syncRoute);',
    codeExample: `console.log("Current path:", window.location.pathname || "/");
console.log("History length:", window.history.length);
console.log("pushState updates URL without full page reload.");`,
    executionSteps: [
      'Inspects window.location.pathname and window.history.length.',
      'Demonstrates the History API properties available in browsers.',
    ],
    expectedOutput: 'Logs current path and browser history stack length.',
    useCases: ['Single-page application routers like Tag Web 2.0'],
    tips: ['Always pair pushState navigation with a popstate listener and server/Netlify fallback to /index.html.'],
    commonMistakes: ['Forgetting popstate so clicking the browser Back button changes the URL without updating the view.'],
    relatedIds: ['js-url-api', 'js-event-listener'],
    quiz: {
      id: 'q-js-history',
      question: 'Which window event fires when the user clicks the browser Back or Forward button after pushState?',
      options: ['popstate', 'hashchange', 'pushstate', 'navigate'],
      correctIndex: 0,
      explanation: 'The popstate event fires on active history entry changes triggered by Back/Forward navigation.',
    },
  },
  {
    id: 'js-clipboard-api',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'Clipboard API (navigator.clipboard)',
    subtitle: 'One-click code and lesson URL copying with async feedback',
    difficulty: 'Beginner',
    keywords: ['clipboard', 'writeText', 'copy', 'async'],
    explanation:
      'navigator.clipboard.writeText(text) asynchronously copies text to the system clipboard over HTTPS or localhost, returning a Promise so you can display a "Copied!" confirmation.',
    purpose: 'Powers "Copy Code" and "Copy Lesson Link" buttons safely.',
    syntax: 'await navigator.clipboard.writeText(code);',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <button id="copyBtn" style="padding:8px 14px; background:#64ffda; color:#010409; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Copy Snippet</button>
</div>
<script>
  document.getElementById("copyBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("console.log('Tag Web');");
      console.log("Copied to clipboard!");
    } catch {
      console.log("Clipboard permission blocked in sandboxed preview.");
    }
  });
</script>`,
    executionSteps: [
      'Attempts navigator.clipboard.writeText on click.',
      'Handles permission denial gracefully in try...catch.',
    ],
    expectedOutput: 'Copies snippet or reports sandbox clipboard policy cleanly.',
    useCases: ['Copy code buttons, shareable URL copy buttons'],
    tips: ['Always wrap navigator.clipboard.writeText() in try...catch in case permissions are restricted.'],
    commonMistakes: ['Displaying "Copied!" synchronously before the writeText Promise resolves or fails.'],
    relatedIds: ['js-async-await', 'js-url-api'],
    quiz: {
      id: 'q-js-clipboard',
      question: 'What does navigator.clipboard.writeText("hello") return?',
      options: ['A Promise', 'A boolean true/false', 'The copied string', 'An Event'],
      correctIndex: 0,
      explanation: 'The modern Clipboard API is asynchronous and returns a Promise.',
    },
  },
  {
    id: 'js-intersection-observer',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'IntersectionObserver API',
    subtitle: 'Detecting when elements enter the viewport without slow scroll listeners',
    difficulty: 'Intermediate',
    keywords: ['IntersectionObserver', 'lazy load', 'viewport', 'scroll'],
    explanation:
      'IntersectionObserver asynchronously watches when target elements enter or leave the screen—ideal for lazy-loading media, highlighting active table-of-contents headings, or infinite lists without blocking scroll performance.',
    purpose: 'Replaces heavy scroll-event calculations with an efficient native browser observer.',
    syntax: 'const obs = new IntersectionObserver((entries) => { ... });\nobs.observe(el);',
    codeExample: `<div style="font-family:sans-serif; padding:16px; background:#0d1117; color:#f8fafc;">
  <div id="target" style="padding:16px; border:1px solid #64ffda; border-radius:8px;">Observed Element</div>
</div>
<script>
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      console.log("Is visible in viewport?", entry.isIntersecting);
    });
  });
  obs.observe(document.getElementById("target"));
</script>`,
    executionSteps: [
      'Creates an IntersectionObserver callback.',
      'Observes #target and logs entry.isIntersecting (true).',
    ],
    expectedOutput: 'Is visible in viewport? true',
    useCases: ['Active section highlighting, lazy-loading heavy embeds'],
    tips: ['Call observer.disconnect() when cleaning up so no orphaned observers remain.'],
    commonMistakes: ['Running getBoundingClientRect() inside scroll events instead of using IntersectionObserver.'],
    relatedIds: ['js-dom-select', 'html-img'],
    quiz: {
      id: 'q-js-intersection',
      question: 'Which boolean property on an IntersectionObserverEntry tells you whether the element is currently visible?',
      options: ['entry.isIntersecting', 'entry.isVisible', 'entry.inViewport', 'entry.active'],
      correctIndex: 0,
      explanation: 'entry.isIntersecting is true when the target overlaps the root viewport.',
    },
  },
  {
    id: 'js-web-audio-matchmedia',
    tech: 'javascript',
    categoryId: 'js-browser-apis',
    categoryName: 'Browser APIs',
    title: 'matchMedia & Browser Capabilities',
    subtitle: 'Reading reduced-motion, standalone PWA mode, and online status in JS',
    difficulty: 'Intermediate',
    keywords: ['matchMedia', 'navigator.onLine', 'PWA', 'prefers-reduced-motion'],
    explanation:
      'window.matchMedia() lets JavaScript test CSS media queries—like whether the app is running as an installed PWA ((display-mode: standalone)) or whether the user prefers reduced motion. navigator.onLine tracks network connectivity.',
    purpose: 'Connects JavaScript behavior to PWA installability, offline banners, and accessibility preferences.',
    syntax: 'const isStandalone = window.matchMedia("(display-mode: standalone)").matches;',
    codeExample: `const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches;

console.log("Online status:", navigator.onLine);
console.log("Prefers reduced motion:", prefersReduced);
console.log("Installed PWA mode:", isStandalone);`,
    executionSteps: [
      'Queries prefers-reduced-motion and standalone display-mode.',
      'Reads navigator.onLine.',
      'Logs all three browser environment flags.',
    ],
    expectedOutput: 'Logs real online status, reduced motion preference, and standalone PWA state.',
    useCases: ['PWA install prompts, offline indicators, accessible animations'],
    tips: ['Combine navigator.onLine with window "online" and "offline" events for instant UI feedback.'],
    commonMistakes: ['Polling connectivity in a timer instead of listening to native online/offline events.'],
    relatedIds: ['css-keyframes', 'js-localstorage'],
    quiz: {
      id: 'q-js-matchmedia',
      question: 'Which media query checks if a PWA is running in installed app mode?',
      options: ['(display-mode: standalone)', '(pwa-installed: true)', '(app-mode: native)', '(offline: true)'],
      correctIndex: 0,
      explanation: 'window.matchMedia("(display-mode: standalone)").matches detects installed standalone PWA launches.',
    },
  },
];

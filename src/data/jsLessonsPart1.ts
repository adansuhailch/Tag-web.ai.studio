import { LessonRecord } from '../types/curriculum';

export const JS_LESSONS_PART1: LessonRecord[] = [
  // ==================== 1. BASICS (7 topics) ====================
  {
    id: 'js-variables',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Variables (let, const & var)',
    subtitle: 'Storing and naming values safely in modern JavaScript',
    difficulty: 'Beginner',
    keywords: ['variables', 'let', 'const', 'var', 'scope'],
    explanation:
      'Variables store data in memory so your code can read and update it. Use const by default when a binding should not be reassigned, and let when the value needs to change. Avoid var in modern JavaScript because it ignores block scope.',
    purpose: 'Stores reusable values safely without accidental global leaks.',
    syntax: 'const siteName = "Tag Web";\nlet lessonCount = 63;',
    codeExample: `const platform = "Tag Web";
let completedLessons = 2;
completedLessons += 1;

console.log("Platform:", platform);
console.log("Completed:", completedLessons);`,
    executionSteps: [
      'Line 1 creates a constant binding named platform set to "Tag Web".',
      'Line 2 creates a mutable let variable completedLessons set to 2.',
      'Line 3 increments completedLessons by 1 to become 3.',
      'Lines 5–6 print both values to the console.',
    ],
    expectedOutput: 'Platform: Tag Web\nCompleted: 3',
    useCases: ['Tracking scores, user input, configuration constants'],
    tips: ['Start with const everywhere and switch to let only when reassignment is required.'],
    commonMistakes: ['Reassigning a const variable, which throws a TypeError.'],
    relatedIds: ['js-data-types', 'js-template-literals'],
    miniChallenge: {
      prompt: 'Declare a const named learner with your name and log a greeting.',
      hint: 'Use console.log("Welcome,", learner);',
    },
    quiz: {
      id: 'q-js-variables',
      question: 'Which keyword should be your default choice for variables that are not reassigned?',
      options: ['const', 'var', 'let', 'static'],
      correctIndex: 0,
      explanation: 'Using const by default prevents accidental reassignments and makes code intent clear.',
    },
  },
  {
    id: 'js-data-types',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Primitive Data Types & typeof',
    subtitle: 'String, Number, Boolean, Undefined, Null, Symbol, and BigInt',
    difficulty: 'Beginner',
    keywords: ['data types', 'string', 'number', 'boolean', 'null', 'undefined', 'typeof'],
    explanation:
      'JavaScript has seven primitive types: string, number, boolean, undefined (declared without value), null (intentional empty value), symbol, and bigint. Use typeof to inspect a value’s type.',
    purpose: 'Helps you choose the right data structure and avoid type bugs.',
    syntax: 'typeof "hello" // "string"\ntypeof 42      // "number"',
    codeExample: `const title = "JS Hub";
const topics = 63;
const isFree = true;
let notAssigned;
const empty = null;

console.log(typeof title, typeof topics, typeof isFree);
console.log("notAssigned:", typeof notAssigned);
console.log("empty === null:", empty === null);`,
    executionSteps: [
      'Creates five variables representing string, number, boolean, undefined, and null.',
      'Logs typeof for the first three primitives.',
      'Shows that uninitialized variables have type "undefined" and checks null with === null.',
    ],
    expectedOutput: 'string number boolean\nnotAssigned: undefined\nempty === null: true',
    useCases: ['Validating API responses and function arguments'],
    tips: ['Remember typeof null === "object" is a famous legacy quirk in JS—check value === null directly.'],
    commonMistakes: ['Confusing undefined (not yet assigned) with null (explicitly cleared).'],
    relatedIds: ['js-variables', 'js-type-conversion'],
    quiz: {
      id: 'q-js-data-types',
      question: 'How should you reliably check whether a variable x is null?',
      options: ['x === null', 'typeof x === "null"', 'x.isNull()', 'Boolean(x) === null'],
      correctIndex: 0,
      explanation: 'Because typeof null returns "object" for historical reasons, always check x === null.',
    },
  },
  {
    id: 'js-type-conversion',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Type Conversion & Coercion',
    subtitle: 'Explicit Number(), String(), Boolean() vs implicit coercion',
    difficulty: 'Beginner',
    keywords: ['conversion', 'coercion', 'Number', 'String', 'parseInt', 'truthy', 'falsy'],
    explanation:
      'Form inputs always return strings, so converting explicitly with Number(val), String(val), or Boolean(val) keeps math and comparisons bug-free.',
    purpose: 'Prevents "5" + 2 turning into "52" instead of 7.',
    syntax: 'Number("42")   // 42\nString(100)    // "100"\nBoolean("")    // false',
    codeExample: `const rawInput = "25";
console.log("String concatenation:", rawInput + 5);
console.log("Numeric addition:", Number(rawInput) + 5);
console.log("Falsy check for 0:", Boolean(0));
console.log("Truthy check for 'hi':", Boolean("hi"));`,
    executionSteps: [
      'rawInput holds the string "25".',
      'Adding 5 directly concatenates into "255".',
      'Wrapping rawInput in Number() converts it to 25 so addition yields 30.',
    ],
    expectedOutput: 'String concatenation: 255\nNumeric addition: 30\nFalsy check for 0: false\nTruthy check for \'hi\': true',
    useCases: ['Parsing <input> values into numbers for calculators'],
    tips: ['Memorize the 6 common falsy values: false, 0, "", null, undefined, NaN.'],
    commonMistakes: ['Adding form input strings directly with + without calling Number().'],
    relatedIds: ['js-data-types', 'js-equality'],
    quiz: {
      id: 'q-js-type-conversion',
      question: 'What is the result of Number("10") + 5 in JavaScript?',
      options: ['15', '"105"', 'NaN', '"15"'],
      correctIndex: 0,
      explanation: 'Number("10") converts the string to the number 10, so 10 + 5 evaluates to 15.',
    },
  },
  {
    id: 'js-strings',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'String Methods',
    subtitle: 'Transforming, trimming, slicing, and searching text values',
    difficulty: 'Beginner',
    keywords: ['string', 'trim', 'slice', 'includes', 'toLowerCase', 'replace'],
    explanation:
      'Strings are immutable sequences of characters. Built-in methods like .trim(), .toLowerCase(), .includes(), .slice(), and .replaceAll() return new formatted strings.',
    purpose: 'Cleans user input, formats labels, and searches text.',
    syntax: 'str.trim().toLowerCase().includes("tag")',
    codeExample: `const query = "  Tag Web 2.0  ";
const clean = query.trim();

console.log("Trimmed:", clean);
console.log("Uppercase:", clean.toUpperCase());
console.log("Includes 'Web':", clean.includes("Web"));
console.log("First word:", clean.slice(0, 3));`,
    executionSteps: [
      'query starts with leading and trailing spaces.',
      '.trim() removes outer whitespace.',
      '.toUpperCase(), .includes(), and .slice() inspect and transform the clean string.',
    ],
    expectedOutput: 'Trimmed: Tag Web 2.0\nUppercase: TAG WEB 2.0\nIncludes \'Web\': true\nFirst word: Tag',
    useCases: ['Normalizing search queries and form emails'],
    tips: ['String methods never mutate the original string—always capture the return value.'],
    commonMistakes: ['Calling str.trim() without saving the returned string.'],
    relatedIds: ['js-template-literals', 'js-numbers-math'],
    quiz: {
      id: 'q-js-strings',
      question: 'Which string method removes whitespace from both the start and end of a string?',
      options: ['.trim()', '.strip()', '.clean()', '.slice()'],
      correctIndex: 0,
      explanation: 'String.prototype.trim() removes leading and trailing whitespace.',
    },
  },
  {
    id: 'js-template-literals',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Template Literals',
    subtitle: 'Backtick strings with clean ${expression} interpolation and multi-line support',
    difficulty: 'Beginner',
    keywords: ['template literals', 'backticks', 'interpolation', 'multiline'],
    explanation:
      'Template literals use backticks (`) instead of quotes, letting you embed JavaScript expressions directly via ${...} and write clean multi-line strings.',
    purpose: 'Replaces messy + string concatenation with readable formatting.',
    syntax: 'const msg = `Score: ${score}/${total}`;',
    codeExample: `const track = "JavaScript";
const count = 63;
const summary = \`Track: \${track}
Total Topics: \${count}
Double check: \${count * 2}\`;

console.log(summary);`,
    executionSteps: [
      'Backticks open a multi-line template string.',
      '${track}, ${count}, and ${count * 2} evaluate and insert their values inline.',
    ],
    expectedOutput: 'Track: JavaScript\nTotal Topics: 63\nDouble check: 126',
    useCases: ['Building log messages, URLs, and dynamic UI strings'],
    tips: ['You can place any valid expression—like ternary operators or method calls—inside ${...}.'],
    commonMistakes: ['Using single quotes (\'...\') instead of backticks (`...`) and wondering why ${...} prints literally.'],
    relatedIds: ['js-strings', 'js-variables'],
    quiz: {
      id: 'q-js-template-literals',
      question: 'Which quote character enables ${expression} interpolation in JavaScript?',
      options: ['Backtick (`)', 'Single quote (\')', 'Double quote (")', 'Square bracket ([)'],
      correctIndex: 0,
      explanation: 'Template literals require backticks (`...`) to interpolate ${...} expressions.',
    },
  },
  {
    id: 'js-numbers-math',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Numbers & Math Object',
    subtitle: 'Rounding, random numbers, min/max, and formatting decimals',
    difficulty: 'Beginner',
    keywords: ['Math', 'round', 'floor', 'ceil', 'random', 'toFixed'],
    explanation:
      'The built-in Math object offers essential math utilities: Math.round(), Math.floor(), Math.ceil(), Math.max(), and Math.random() (which returns a number from 0 up to—but not including—1).',
    purpose: 'Performs rounding, dice/random picks, and numeric bounds cleanly.',
    syntax: 'const dice = Math.floor(Math.random() * 6) + 1;',
    codeExample: `const price = 19.987;
console.log("toFixed(2):", price.toFixed(2));
console.log("Math.round(4.6):", Math.round(4.6));
console.log("Math.floor(4.9):", Math.floor(4.9));
console.log("Max:", Math.max(12, 48, 29));`,
    executionSteps: [
      '.toFixed(2) formats the decimal as a two-decimal string "19.99".',
      'Math.round rounds to nearest integer; Math.floor rounds down.',
      'Math.max returns the largest argument.',
    ],
    expectedOutput: 'toFixed(2): 19.99\nMath.round(4.6): 5\nMath.floor(4.9): 4\nMax: 48',
    useCases: ['Quiz percentage scores, games, currency display'],
    tips: ['Remember .toFixed() returns a string, not a number.'],
    commonMistakes: ['Assuming Math.random() can return 1—it always returns < 1.'],
    relatedIds: ['js-arithmetic', 'js-type-conversion'],
    quiz: {
      id: 'q-js-numbers-math',
      question: 'What value range does Math.random() return?',
      options: ['0 (inclusive) up to 1 (exclusive)', '1 to 100', '-1 to 1', '0 to 10'],
      correctIndex: 0,
      explanation: 'Math.random() always returns a floating-point number >= 0 and < 1.',
    },
  },
  {
    id: 'js-comments-strict',
    tech: 'javascript',
    categoryId: 'js-basics',
    categoryName: 'Basics',
    title: 'Comments & Strict Mode',
    subtitle: 'Documenting why code works and catching silent bugs with "use strict"',
    difficulty: 'Beginner',
    keywords: ['comments', 'use strict', 'debugging', 'best practices'],
    explanation:
      'Single-line (//) and multi-line (/* */) comments explain why code makes a decision. "use strict" (enabled automatically inside ES modules) turns silent JS mistakes—like writing to undeclared variables—into clear errors.',
    purpose: 'Improves code readability and prevents silent global variable bugs.',
    syntax: '"use strict";\n// Explain *why*, not just *what*',
    codeExample: `"use strict";
// Calculate percentage safely without zero division
function getPercent(done, total) {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}

console.log("Progress:", getPercent(21, 63) + "%");`,
    executionSteps: [
      'Activates strict mode for safer execution.',
      'Defines getPercent with a zero-division guard.',
      'Logs 33%.',
    ],
    expectedOutput: 'Progress: 33%',
    useCases: ['Writing self-documenting, bug-resistant scripts'],
    tips: ['ES modules (<script type="module">) are automatically in strict mode.'],
    commonMistakes: ['Writing comments that repeat obvious code instead of explaining intent or edge cases.'],
    relatedIds: ['js-variables', 'js-scope'],
    quiz: {
      id: 'q-js-strict',
      question: 'Which script loading mode automatically enables JavaScript strict mode?',
      options: ['ES modules (type="module")', 'Inline HTML onclick', 'Classic <script> without attributes', 'CSS <style>'],
      correctIndex: 0,
      explanation: 'JavaScript ES modules always execute in strict mode automatically.',
    },
  },

  // ==================== 2. OPERATORS (6 topics) ====================
  {
    id: 'js-arithmetic',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Arithmetic Operators',
    subtitle: 'Addition, subtraction, multiplication, division, remainder (%), and exponent (**)',
    difficulty: 'Beginner',
    keywords: ['arithmetic', 'modulo', 'remainder', 'exponent', 'math'],
    explanation:
      'Standard math operators include +, -, *, /, % (remainder/modulo), and ** (exponentiation). The remainder operator % is especially handy for checking even/odd numbers or wrapping array indices.',
    purpose: 'Performs calculations, counters, and periodic checks.',
    syntax: '10 % 3  // 1 (remainder)\n2 ** 4  // 16 (2 to the power of 4)',
    codeExample: `const total = 17;
const perPage = 5;

console.log("Remainder:", total % perPage);
console.log("Is 8 even?", 8 % 2 === 0);
console.log("2 cubed:", 2 ** 3);`,
    executionSteps: [
      '17 % 5 evaluates the leftover remainder (2).',
      '8 % 2 === 0 checks divisibility by 2.',
      '2 ** 3 raises 2 to the 3rd power (8).',
    ],
    expectedOutput: 'Remainder: 2\nIs 8 even? true\n2 cubed: 8',
    useCases: ['Pagination counts, even/odd striping, game loops'],
    tips: ['Use parentheses to make operator precedence unmistakable in complex formulas.'],
    commonMistakes: ['Using ^ for exponentiation (in JS, ^ is bitwise XOR; use ** for powers).'],
    relatedIds: ['js-assignment', 'js-numbers-math'],
    quiz: {
      id: 'q-js-arithmetic',
      question: 'What does 15 % 4 evaluate to in JavaScript?',
      options: ['3', '3.75', '1', '4'],
      correctIndex: 0,
      explanation: '15 divided by 4 is 3 with a remainder of 3, so 15 % 4 equals 3.',
    },
  },
  {
    id: 'js-assignment',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Assignment & Increment Operators',
    subtitle: 'Shorthand updates with +=, -=, *=, ++, and --',
    difficulty: 'Beginner',
    keywords: ['assignment', '+=', '++', '--', 'increment'],
    explanation:
      'Compound assignment operators (+=, -=, *=) update a variable concisely. Increment (++) and decrement (--) add or subtract 1.',
    purpose: 'Updates counters, totals, and accumulators cleanly.',
    syntax: 'score += 10;\ncount++;',
    codeExample: `let score = 10;
score += 5;
score *= 2;
score--;

console.log("Final score:", score);`,
    executionSteps: [
      'score starts at 10.',
      'score += 5 makes it 15.',
      'score *= 2 doubles it to 30.',
      'score-- subtracts 1 to yield 29.',
    ],
    expectedOutput: 'Final score: 29',
    useCases: ['Accumulators in loops, game scores, cart quantities'],
    tips: ['Using score += 1 or score++ on its own line is clearer than mixing ++ inside complex expressions.'],
    commonMistakes: ['Writing =+ instead of += (which assigns positive value instead of adding).'],
    relatedIds: ['js-arithmetic', 'js-for-loop'],
    quiz: {
      id: 'q-js-assignment',
      question: 'If let x = 8; and then x += 4;, what is x?',
      options: ['12', '4', '32', '8'],
      correctIndex: 0,
      explanation: 'x += 4 is shorthand for x = x + 4, resulting in 12.',
    },
  },
  {
    id: 'js-equality',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Comparison & Strict Equality (=== vs ==)',
    subtitle: 'Comparing values reliably without unexpected type coercion',
    difficulty: 'Beginner',
    keywords: ['comparison', '===', '!==', '==', 'equality'],
    explanation:
      'Always prefer strict equality (=== and !==), which checks both value AND type. Loose equality (==) performs hidden type conversions that cause subtle bugs (like "0" == false being true).',
    purpose: 'Compares values accurately in conditions and filters.',
    syntax: '5 === "5" // false\n5 === 5   // true',
    codeExample: `console.log("5 == '5':", 5 == "5");
console.log("5 === '5':", 5 === "5");
console.log("10 > 3:", 10 > 3);
console.log("5 !== 4:", 5 !== 4);`,
    executionSteps: [
      '== coerces "5" to 5 and returns true.',
      '=== compares both type and value and returns false.',
      'Logs relational > and strict inequality !== checks.',
    ],
    expectedOutput: '5 == \'5\': true\n5 === \'5\': false\n10 > 3: true\n5 !== 4: true',
    useCases: ['Conditional checks, search filters, quiz validation'],
    tips: ['Make === and !== your default habit in every JavaScript file.'],
    commonMistakes: ['Accidentally writing = (assignment) instead of === inside an if statement.'],
    relatedIds: ['js-if-else', 'js-type-conversion'],
    quiz: {
      id: 'q-js-equality',
      question: 'What does 0 === false evaluate to in JavaScript?',
      options: ['false', 'true', 'undefined', 'TypeError'],
      correctIndex: 0,
      explanation: 'Strict equality === sees a number (0) and a boolean (false), so it returns false.',
    },
  },
  {
    id: 'js-logical',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Logical Operators (&&, ||, !)',
    subtitle: 'Combining boolean conditions and short-circuit evaluation',
    difficulty: 'Beginner',
    keywords: ['logical', '&&', '||', '!', 'and', 'or', 'not'],
    explanation:
      '&& (AND) requires both sides to be truthy, || (OR) requires at least one truthy side, and ! (NOT) flips a boolean. Both && and || short-circuit as soon as the result is known.',
    purpose: 'Combines multiple rules in if statements and guards.',
    syntax: 'if (isReady && !isLoading) { ... }',
    codeExample: `const hasAccount = false;
const isFreePlatform = true;
const canLearn = hasAccount || isFreePlatform;

console.log("Can learn on Tag Web?", canLearn);
console.log("Needs login?", !isFreePlatform);`,
    executionSteps: [
      'hasAccount is false, isFreePlatform is true.',
      'false || true evaluates to true.',
      '!isFreePlatform flips true to false.',
    ],
    expectedOutput: 'Can learn on Tag Web? true\nNeeds login? false',
    useCases: ['Form validation checks, feature guards'],
    tips: ['Remember && evaluates before || if combined—use parentheses to clarify intent.'],
    commonMistakes: ['Using || for defaults when 0 or "" are valid values—use ?? instead!'],
    relatedIds: ['js-nullish-optional', 'js-if-else'],
    quiz: {
      id: 'q-js-logical',
      question: 'What does !(true && false) evaluate to?',
      options: ['true', 'false', 'undefined', 'null'],
      correctIndex: 0,
      explanation: 'true && false is false, and !false negates it to true.',
    },
  },
  {
    id: 'js-ternary',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Ternary Operator (? :)',
    subtitle: 'Concise inline conditional expression returning one of two values',
    difficulty: 'Beginner',
    keywords: ['ternary', 'conditional', '?:'],
    explanation:
      'The ternary operator condition ? valueIfTrue : valueIfFalse picks between two expressions in a single readable line.',
    purpose: 'Computes conditional values cleanly inside assignments or template literals.',
    syntax: 'const label = completed ? "Done" : "In Progress";',
    codeExample: `const score = 85;
const status = score >= 70 ? "Passed" : "Keep Practicing";

console.log(\`Score \${score}: \${status}\`);`,
    executionSteps: [
      'Evaluates score >= 70 (85 >= 70 is true).',
      'Selects the first branch "Passed".',
    ],
    expectedOutput: 'Score 85: Passed',
    useCases: ['Conditional labels, CSS class names, default messaging'],
    tips: ['Never nest multiple ternaries inside each other—use if/else or a helper function for multi-branch logic.'],
    commonMistakes: ['Forgetting the : fallback branch.'],
    relatedIds: ['js-if-else', 'js-logical'],
    quiz: {
      id: 'q-js-ternary',
      question: 'What does const x = 5 > 10 ? "A" : "B"; assign to x?',
      options: ['"B"', '"A"', 'true', 'false'],
      correctIndex: 0,
      explanation: 'Since 5 > 10 is false, the ternary evaluates to the second expression "B".',
    },
  },
  {
    id: 'js-nullish-optional',
    tech: 'javascript',
    categoryId: 'js-operators',
    categoryName: 'Operators',
    title: 'Nullish Coalescing (??) & Optional Chaining (?.)',
    subtitle: 'Safe property access and accurate default fallbacks',
    difficulty: 'Intermediate',
    keywords: ['??', '?.', 'nullish', 'optional chaining', 'fallback'],
    explanation:
      'Optional chaining (?.) safely reads nested properties without crashing if an intermediate object is null or undefined. Nullish coalescing (??) supplies a fallback ONLY for null or undefined—keeping valid 0 or "" intact.',
    purpose: 'Prevents "Cannot read properties of undefined" crashes cleanly.',
    syntax: 'const city = user?.address?.city ?? "Unknown";',
    codeExample: `const user = { name: "Adan", progressCount: 0 };

console.log("Count with ??:", user.progressCount ?? 10);
console.log("Safe nested read:", user.profile?.bio ?? "No bio added");`,
    executionSteps: [
      'user.progressCount is 0 (not null/undefined), so ?? preserves 0.',
      'user.profile is undefined, so ?. safely returns undefined without throwing.',
      '?? supplies "No bio added".',
    ],
    expectedOutput: 'Count with ??: 0\nSafe nested read: No bio added',
    useCases: ['Reading optional API data and localStorage records'],
    tips: ['Prefer ?? over || whenever 0, false, or "" are legitimate values.'],
    commonMistakes: ['Using || for numeric defaults and accidentally overwriting 0.'],
    relatedIds: ['js-logical', 'js-objects-basics'],
    quiz: {
      id: 'q-js-nullish',
      question: 'What does 0 ?? 42 evaluate to?',
      options: ['0', '42', 'undefined', 'false'],
      correctIndex: 0,
      explanation: '?? only falls back on null or undefined, so 0 is preserved.',
    },
  },

  // ==================== 3. CONTROL FLOW (6 topics) ====================
  {
    id: 'js-if-else',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'if / else if / else',
    subtitle: 'Branching program execution based on boolean conditions',
    difficulty: 'Beginner',
    keywords: ['if', 'else', 'else if', 'conditional', 'branch'],
    explanation:
      'if statements run a code block when a condition is truthy. Chain else if for extra checks and else as a final fallback.',
    purpose: 'Makes decisions in response to user input and state.',
    syntax: 'if (score >= 90) {\n  grade = "A";\n} else {\n  grade = "B";\n}',
    codeExample: `const percent = 78;

if (percent >= 90) {
  console.log("Level: Mastery");
} else if (percent >= 60) {
  console.log("Level: Solid Progress");
} else {
  console.log("Level: Getting Started");
}`,
    executionSteps: [
      'Checks 78 >= 90 (false).',
      'Checks 78 >= 60 (true) and runs the second branch.',
      'Skips the remaining else branch.',
    ],
    expectedOutput: 'Level: Solid Progress',
    useCases: ['Grading quizzes, form validation, access checks'],
    tips: ['Order conditions from most specific/highest threshold down to general fallback.'],
    commonMistakes: ['Writing overlapping conditions in the wrong order so a later else if is never reached.'],
    relatedIds: ['js-switch', 'js-equality'],
    quiz: {
      id: 'q-js-if-else',
      question: 'In an if / else if / else chain, how many blocks can execute per run?',
      options: ['At most one', 'All matching blocks', 'Always two', 'None if else is present'],
      correctIndex: 0,
      explanation: 'Once the first matching branch runs, the rest of the if/else chain is skipped.',
    },
  },
  {
    id: 'js-switch',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'switch Statement',
    subtitle: 'Clean multi-case matching against a single value',
    difficulty: 'Beginner',
    keywords: ['switch', 'case', 'break', 'default'],
    explanation:
      'switch compares an expression using strict equality (===) against multiple case clauses. Always end each case with break (or return) unless you intentionally want fall-through.',
    purpose: 'Replaces long repetitive else-if chains checking the same variable.',
    syntax: 'switch (tech) {\n  case "html": return "#e34c26";\n  default: return "#64ffda";\n}',
    codeExample: `const tech = "css";

switch (tech) {
  case "html":
    console.log("Orange Accent (#e34c26)");
    break;
  case "css":
    console.log("Blue Accent (#264de4)");
    break;
  case "javascript":
    console.log("Yellow Accent (#f7df1e)");
    break;
  default:
    console.log("Cyan Accent (#64ffda)");
}`,
    executionSteps: [
      'Compares tech ("css") strictly against "html" (no match).',
      'Matches case "css" and logs Blue Accent.',
      'break exits the switch block immediately.',
    ],
    expectedOutput: 'Blue Accent (#264de4)',
    useCases: ['Routing views, keyboard key handlers, action dispatchers'],
    tips: ['Include a default case to handle unexpected values safely.'],
    commonMistakes: ['Forgetting break at the end of a case, causing execution to fall into the next case.'],
    relatedIds: ['js-if-else', 'js-break-continue'],
    quiz: {
      id: 'q-js-switch',
      question: 'What happens if you omit break at the end of a matching switch case?',
      options: [
        'Execution continues ("falls through") into the next case below it',
        'JavaScript throws a SyntaxError',
        'The switch stops automatically',
        'It jumps to default immediately',
      ],
      correctIndex: 0,
      explanation: 'Without break or return, execution falls through into subsequent case blocks.',
    },
  },
  {
    id: 'js-for-loop',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'for Loop',
    subtitle: 'Counter-controlled loop for repeating tasks a known number of times',
    difficulty: 'Beginner',
    keywords: ['for', 'loop', 'iteration', 'counter'],
    explanation:
      'A classic for loop has three parts: initialization (let i = 0), condition (i < 5), and increment (i++). It repeats as long as the condition stays true.',
    purpose: 'Repeats work a specific number of iterations or walks numeric ranges.',
    syntax: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
    codeExample: `let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("Sum 1..5 =", sum);`,
    executionSteps: [
      'Initializes i = 1.',
      'Adds i to sum for i = 1, 2, 3, 4, 5.',
      'Stops when i becomes 6 and logs 15.',
    ],
    expectedOutput: 'Sum 1..5 = 15',
    useCases: ['Generating grids, retrying N times, index-based loops'],
    tips: ['Always use let (never const) for the loop counter i because it updates every turn.'],
    commonMistakes: ['Off-by-one bugs (< vs <=) or infinite loops when forgetting i++.'],
    relatedIds: ['js-while-loop', 'js-for-of'],
    quiz: {
      id: 'q-js-for-loop',
      question: 'How many times does for (let i = 0; i < 4; i++) execute?',
      options: ['4 times (i = 0, 1, 2, 3)', '3 times', '5 times', 'Infinite times'],
      correctIndex: 0,
      explanation: 'It runs for i = 0, 1, 2, and 3, then stops when i reaches 4.',
    },
  },
  {
    id: 'js-while-loop',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'while & do...while Loops',
    subtitle: 'Condition-driven loops for unknown iteration counts',
    difficulty: 'Beginner',
    keywords: ['while', 'do while', 'loop'],
    explanation:
      'while checks the condition before each iteration. do...while runs its body at least once before checking the condition.',
    purpose: 'Loops until a dynamic state changes rather than a fixed count.',
    syntax: 'while (attempts < 3) {\n  attempts++;\n}',
    codeExample: `let energy = 3;
while (energy > 0) {
  console.log("Step with energy:", energy);
  energy--;
}
console.log("Loop finished.");`,
    executionSteps: [
      'Starts with energy = 3.',
      'Logs and decrements energy while > 0.',
      'Exits when energy hits 0.',
    ],
    expectedOutput: 'Step with energy: 3\nStep with energy: 2\nStep with energy: 1\nLoop finished.',
    useCases: ['Game loops, polling queues, reading streams'],
    tips: ['Always make sure something inside the loop changes the condition toward false so it cannot hang forever.'],
    commonMistakes: ['Creating an infinite loop by forgetting to update the loop variable inside while.'],
    relatedIds: ['js-for-loop', 'js-break-continue'],
    quiz: {
      id: 'q-js-while',
      question: 'How does do...while differ from a standard while loop?',
      options: [
        'do...while always executes the loop body at least once before checking the condition',
        'do...while runs backwards',
        'while cannot use numbers',
        'do...while never stops',
      ],
      correctIndex: 0,
      explanation: 'Because do...while checks the condition at the bottom, its body always runs at least once.',
    },
  },
  {
    id: 'js-for-of',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'for...of & for...in Loops',
    subtitle: 'Clean iteration over array/string values (for...of) and object keys (for...in)',
    difficulty: 'Beginner',
    keywords: ['for...of', 'for...in', 'iterable', 'keys'],
    explanation:
      'for...of iterates directly over values of iterables (Arrays, Strings, Sets, Maps). for...in iterates over enumerable property keys of an object.',
    purpose: 'Eliminates manual index variables when reading lists or object properties.',
    syntax: 'for (const item of items) { console.log(item); }',
    codeExample: `const techs = ["HTML", "CSS", "JS"];
for (const tech of techs) {
  console.log("Learn:", tech);
}

const accents = { html: "orange", css: "blue" };
for (const key in accents) {
  console.log(key, "->", accents[key]);
}`,
    executionSteps: [
      'for...of yields each string value from the techs array.',
      'for...in yields each property name from the accents object.',
    ],
    expectedOutput: 'Learn: HTML\nLearn: CSS\nLearn: JS\nhtml -> orange\ncss -> blue',
    useCases: ['Looping arrays, NodeLists, strings, and config objects'],
    tips: ['Use for...of for arrays and Object.entries(obj) with for...of for objects when possible.'],
    commonMistakes: ['Using for...in on arrays—it iterates string index keys ("0", "1") and inherited properties.'],
    relatedIds: ['js-for-loop', 'js-array-map-filter'],
    quiz: {
      id: 'q-js-for-of',
      question: 'Which loop is designed specifically to iterate over array values cleanly?',
      options: ['for...of', 'for...in', 'do...in', 'switch'],
      correctIndex: 0,
      explanation: 'for...of iterates directly over iterable values such as Array items or String characters.',
    },
  },
  {
    id: 'js-break-continue',
    tech: 'javascript',
    categoryId: 'js-control-flow',
    categoryName: 'Control Flow',
    title: 'break, continue & try...catch',
    subtitle: 'Exiting or skipping loop iterations and catching runtime errors safely',
    difficulty: 'Intermediate',
    keywords: ['break', 'continue', 'try', 'catch', 'finally', 'throw'],
    explanation:
      'break stops a loop immediately, while continue skips the rest of the current iteration and moves to the next. try...catch handles runtime errors gracefully without crashing your app.',
    purpose: 'Controls loop exits and prevents crashes from bad JSON or network errors.',
    syntax: 'try { JSON.parse(raw); } catch (err) { console.error(err.message); }',
    codeExample: `for (let i = 1; i <= 5; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log("Item:", i);
}

try {
  JSON.parse("{invalid json}");
} catch (error) {
  console.log("Handled error safely:", error.name);
}`,
    executionSteps: [
      'Skips i === 2 via continue, stops at i === 5 via break (prints 1, 3, 4).',
      'try attempts JSON.parse on invalid text.',
      'catch intercepts the SyntaxError cleanly.',
    ],
    expectedOutput: 'Item: 1\nItem: 3\nItem: 4\nHandled error safely: SyntaxError',
    useCases: ['Parsing user-imported JSON backups safely', 'Early loop termination on match'],
    tips: ['Always parse localStorage or imported JSON inside try...catch.'],
    commonMistakes: ['Swallowing errors silently inside catch without logging or notifying the user.'],
    relatedIds: ['js-for-loop', 'js-async-await'],
    quiz: {
      id: 'q-js-break-continue',
      question: 'What does continue do inside a for loop?',
      options: [
        'Skips the rest of the current iteration and jumps to the next iteration',
        'Exits the entire loop permanently',
        'Restarts the function from line 1',
        'Throws an error',
      ],
      correctIndex: 0,
      explanation: 'continue skips remaining code in the current loop turn and advances to the next turn.',
    },
  },

  // ==================== 4. FUNCTIONS (7 topics) ====================
  {
    id: 'js-func-declarations',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Function Declarations & Expressions',
    subtitle: 'Defining reusable blocks of logic with inputs and return values',
    difficulty: 'Beginner',
    keywords: ['function', 'declaration', 'expression', 'return', 'hoisting'],
    explanation:
      'Functions bundle reusable logic. Function declarations (function add(a, b) {}) are hoisted so they can be called before their definition line; function expressions (const add = function...) are not hoisted.',
    purpose: 'Avoids repeating code and breaks big tasks into small testable units.',
    syntax: 'function greet(name) {\n  return `Hello, ${name}!`;\n}',
    codeExample: `console.log(welcome("Adan")); // Hoisted declaration

function welcome(name) {
  return \`Welcome back, \${name}!\`;
}

const double = function (n) {
  return n * 2;
};

console.log("double(7) =", double(7));`,
    executionSteps: [
      'welcome() works even above its declaration due to hoisting.',
      'double is assigned an anonymous function expression and called with 7.',
    ],
    expectedOutput: 'Welcome back, Adan!\ndouble(7) = 14',
    useCases: ['Reusable helpers, event handlers, validation functions'],
    tips: ['A function without a return statement automatically returns undefined.'],
    commonMistakes: ['Using console.log() inside a helper when the caller expects a return value.'],
    relatedIds: ['js-arrow-functions', 'js-parameters'],
    quiz: {
      id: 'q-js-func-decl',
      question: 'What does a JavaScript function return if it has no return statement?',
      options: ['undefined', 'null', '0', 'false'],
      correctIndex: 0,
      explanation: 'Functions that finish without an explicit return statement return undefined.',
    },
  },
  {
    id: 'js-arrow-functions',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Arrow Functions (=>)',
    subtitle: 'Concise ES6 function syntax with implicit returns and lexical this',
    difficulty: 'Beginner',
    keywords: ['arrow function', '=>', 'implicit return', 'es6'],
    explanation:
      'Arrow functions provide shorter syntax—especially for callbacks like .map() and .filter(). Single-expression arrow functions return automatically without needing { return ... }.',
    purpose: 'Makes array callbacks and short helpers concise and readable.',
    syntax: 'const square = (n) => n * n;',
    codeExample: `const square = (n) => n * n;
const makeUser = (name) => ({ name, role: "Student" });

console.log("square(6) =", square(6));
console.log("user =", JSON.stringify(makeUser("Sara")));`,
    executionSteps: [
      'square uses an implicit return to compute n * n.',
      'makeUser wraps an object literal in parentheses ({...}) so JS knows it is not a function block.',
    ],
    expectedOutput: 'square(6) = 36\nuser = {"name":"Sara","role":"Student"}',
    useCases: ['Array .map/.filter/.sort callbacks', 'Event listeners'],
    tips: ['Wrap object literals in parentheses ({ key: val }) when using an implicit arrow return!'],
    commonMistakes: ['Writing x => { name: x } without parentheses—JS interprets { } as a block instead of an object.'],
    relatedIds: ['js-func-declarations', 'js-array-map-filter'],
    quiz: {
      id: 'q-js-arrow',
      question: 'How do you implicitly return an object literal from an arrow function?',
      options: ['() => ({ a: 1 })', '() => { a: 1 }', '() => [a: 1]', '() => return { a: 1 }'],
      correctIndex: 0,
      explanation: 'Wrapping the object literal in parentheses () => ({ ... }) prevents JS from parsing braces as a code block.',
    },
  },
  {
    id: 'js-parameters',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Default & Rest Parameters (...args)',
    subtitle: 'Safe fallback parameter values and variable-length argument lists',
    difficulty: 'Beginner',
    keywords: ['parameters', 'default', 'rest', '...args', 'arguments'],
    explanation:
      'Default parameters assign fallback values when an argument is undefined. Rest parameters (...nums) gather any extra arguments into a real Array.',
    purpose: 'Makes functions flexible and safe against missing arguments.',
    syntax: 'function sumAll(label = "Total", ...nums) { ... }',
    codeExample: `function greet(name = "Developer") {
  return \`Hi, \${name}!\`;
}

function sum(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

console.log(greet());
console.log(greet("Adan"));
console.log("sum(2, 4, 6) =", sum(2, 4, 6));`,
    executionSteps: [
      'greet() falls back to "Developer" when called with no argument.',
      'sum(2, 4, 6) packs [2, 4, 6] into numbers and sums them.',
    ],
    expectedOutput: 'Hi, Developer!\nHi, Adan!\nsum(2, 4, 6) = 12',
    useCases: ['Configurable UI helpers, math utilities'],
    tips: ['Rest parameters (...rest) must always be the last parameter in the function signature.'],
    commonMistakes: ['Putting another parameter after ...rest, which throws a SyntaxError.'],
    relatedIds: ['js-func-declarations', 'js-spread-rest'],
    quiz: {
      id: 'q-js-params',
      question: 'What data structure does a rest parameter (...items) create inside a function?',
      options: ['A standard JavaScript Array', 'A plain Object', 'A Set', 'A String'],
      correctIndex: 0,
      explanation: 'Rest parameters collect remaining arguments into a genuine Array instance.',
    },
  },
  {
    id: 'js-scope',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Scope (Global, Function & Block)',
    subtitle: 'Where variables live and who can access them',
    difficulty: 'Beginner',
    keywords: ['scope', 'block scope', 'lexical scope', 'global'],
    explanation:
      'Scope determines variable visibility. let and const are block-scoped (confined to { ... } blocks like if/for), whereas variables inside functions stay private to that function.',
    purpose: 'Prevents naming collisions and keeps internal state encapsulated.',
    syntax: 'if (true) {\n  const inner = "only here";\n}',
    codeExample: `const appName = "Tag Web"; // outer scope

function showLesson() {
  const lesson = "Scope"; // function scope
  if (true) {
    const note = "Block scoped";
    console.log(appName, "|", lesson, "|", note);
  }
  // note is NOT accessible here
}

showLesson();`,
    executionSteps: [
      'appName is visible inside showLesson and the if block.',
      'lesson is visible throughout showLesson.',
      'note exists strictly inside the if block.',
    ],
    expectedOutput: 'Tag Web | Scope | Block scoped',
    useCases: ['Isolating loop counters and component helpers'],
    tips: ['Keep variables in the narrowest scope possible.'],
    commonMistakes: ['Declaring variables without let/const, or leaking var out of if/for blocks.'],
    relatedIds: ['js-variables', 'js-closures'],
    quiz: {
      id: 'q-js-scope',
      question: 'Where is a const variable declared inside an if (...) { ... } block accessible?',
      options: [
        'Only inside that if block and nested blocks inside it',
        'Anywhere in the entire file',
        'Only outside the function',
        'In CSS stylesheets',
      ],
      correctIndex: 0,
      explanation: 'let and const are block-scoped, so they only exist within their enclosing { ... } block.',
    },
  },
  {
    id: 'js-closures',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Closures',
    subtitle: 'Functions that remember variables from their outer lexical environment',
    difficulty: 'Intermediate',
    keywords: ['closure', 'lexical', 'private state', 'factory'],
    explanation:
      'A closure happens when an inner function remembers and continues accessing variables from its outer function even after the outer function has finished running.',
    purpose: 'Creates private counters, memoized caches, and stateful callbacks.',
    syntax: 'function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}',
    codeExample: `function createCounter(start = 0) {
  let count = start;
  return function increment() {
    count += 1;
    return count;
  };
}

const counterA = createCounter(10);
console.log(counterA());
console.log(counterA());`,
    executionSteps: [
      'createCounter(10) initializes count = 10 and returns increment.',
      'Even after createCounter finishes, increment keeps a closure over count.',
      'Each call advances count to 11, then 12.',
    ],
    expectedOutput: '11\n12',
    useCases: ['Private state without classes, debouncing, event handler factories'],
    tips: ['Think of a closure as a function carrying a backpack of its outer scope variables.'],
    commonMistakes: ['Accidentally sharing a single mutable outer variable when expecting independent instances.'],
    relatedIds: ['js-scope', 'js-higher-order'],
    quiz: {
      id: 'q-js-closures',
      question: 'What allows an inner function returned from createCounter() to keep updating count?',
      options: ['A closure preserving its lexical scope', 'Global window storage', 'JSON serialization', 'Strict mode'],
      correctIndex: 0,
      explanation: 'A closure retains access to variables from its enclosing lexical scope even after the outer function returns.',
    },
  },
  {
    id: 'js-higher-order',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Callbacks & Higher-Order Functions',
    subtitle: 'Passing functions as arguments and returning functions from functions',
    difficulty: 'Intermediate',
    keywords: ['callback', 'higher-order', 'functional'],
    explanation:
      'In JavaScript, functions are first-class values—you can store them in variables, pass them as callbacks to other functions (like addEventListener or map), or return them.',
    purpose: 'Enables composable utilities, event handling, and array pipelines.',
    syntax: 'function applyTwice(fn, x) { return fn(fn(x)); }',
    codeExample: `function transformList(items, callback) {
  const out = [];
  for (const item of items) {
    out.push(callback(item));
  }
  return out;
}

const result = transformList([1, 2, 3], (n) => n * 10);
console.log("Transformed:", JSON.stringify(result));`,
    executionSteps: [
      'transformList accepts an array and a callback function.',
      'Calls callback(item) for 1, 2, and 3.',
      'Returns [10, 20, 30].',
    ],
    expectedOutput: 'Transformed: [10,20,30]',
    useCases: ['Custom array helpers, debounce/throttle wrappers, middleware'],
    tips: ['Pass the function reference (fn), not the called result (fn()), as a callback!'],
    commonMistakes: ['Writing button.addEventListener("click", handleClick()) with parentheses, running it immediately instead of on click.'],
    relatedIds: ['js-closures', 'js-array-map-filter'],
    quiz: {
      id: 'q-js-higher-order',
      question: 'What defines a higher-order function in JavaScript?',
      options: [
        'A function that accepts another function as an argument or returns a function',
        'A function placed at the top of a file',
        'A function using recursion',
        'Any function with more than 3 parameters',
      ],
      correctIndex: 0,
      explanation: 'Higher-order functions operate on other functions by taking them as inputs or returning them.',
    },
  },
  {
    id: 'js-recursion',
    tech: 'javascript',
    categoryId: 'js-functions',
    categoryName: 'Functions',
    title: 'Recursion',
    subtitle: 'Functions calling themselves with a clear base case',
    difficulty: 'Intermediate',
    keywords: ['recursion', 'base case', 'call stack'],
    explanation:
      'Recursion solves a problem by having a function call itself on a smaller sub-problem until it hits a base case that stops the calls.',
    purpose: 'Walks nested trees, menus, JSON folders, and mathematical sequences.',
    syntax: 'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
    codeExample: `function factorial(n) {
  if (n <= 1) return 1; // Base case
  return n * factorial(n - 1);
}

console.log("5! =", factorial(5));`,
    executionSteps: [
      'factorial(5) calls 5 * factorial(4), down to factorial(1).',
      'Base case n <= 1 returns 1.',
      'Unwinds the stack: 1 * 2 * 3 * 4 * 5 = 120.',
    ],
    expectedOutput: '5! = 120',
    useCases: ['Nested category trees, DOM traversal, folder structures'],
    tips: ['Always write and test your base case first to prevent a Maximum call stack size exceeded error.'],
    commonMistakes: ['Forgetting the base case or not moving closer to it on each recursive call.'],
    relatedIds: ['js-func-declarations', 'js-scope'],
    quiz: {
      id: 'q-js-recursion',
      question: 'What happens if a recursive function lacks a reachable base case?',
      options: [
        'It overflows the call stack (RangeError: Maximum call stack size exceeded)',
        'It automatically converts into a for loop',
        'It returns 0',
        'It pauses silently',
      ],
      correctIndex: 0,
      explanation: 'Without a stopping base case, recursive calls fill the call stack until a RangeError occurs.',
    },
  },

  // ==================== 5. ARRAYS (7 topics) ====================
  {
    id: 'js-arrays-basics',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'Array Basics & Indexing',
    subtitle: 'Ordered zero-indexed collections and .length / .at()',
    difficulty: 'Beginner',
    keywords: ['array', 'index', 'length', 'at'],
    explanation:
      'Arrays store ordered lists of values starting at index 0. Access the last item cleanly using arr.at(-1) or arr[arr.length - 1].',
    purpose: 'Manages lists of lessons, tasks, scores, or search results.',
    syntax: 'const tags = ["html", "css", "js"];\ntags[0];      // "html"\ntags.at(-1);  // "js"',
    codeExample: `const stack = ["HTML", "CSS", "JavaScript"];

console.log("First:", stack[0]);
console.log("Last:", stack.at(-1));
console.log("Count:", stack.length);`,
    executionSteps: [
      'Creates a 3-element array.',
      'Reads index 0 ("HTML") and negative index -1 ("JavaScript").',
      'Reads .length (3).',
    ],
    expectedOutput: 'First: HTML\nLast: JavaScript\nCount: 3',
    useCases: ['Lists of items, navigation menus, quiz questions'],
    tips: ['Prefer .at(-1) for reading the last element concisely.'],
    commonMistakes: ['Accessing arr[arr.length] instead of arr[arr.length - 1], returning undefined.'],
    relatedIds: ['js-array-mutators', 'js-array-map-filter'],
    quiz: {
      id: 'q-js-arrays-basics',
      question: 'What does ["a", "b", "c"].at(-1) return?',
      options: ['"c"', '"a"', 'undefined', '-1'],
      correctIndex: 0,
      explanation: '.at(-1) reads one element from the end of the array, returning "c".',
    },
  },
  {
    id: 'js-array-mutators',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'push, pop, shift, unshift & splice',
    subtitle: 'Adding and removing items at the ends or middle of an array',
    difficulty: 'Beginner',
    keywords: ['push', 'pop', 'shift', 'unshift', 'splice', 'slice'],
    explanation:
      'push/pop add and remove at the end; unshift/shift add and remove at the start; splice modifies elements at any index. Contrast with slice(), which copies a range without mutating the original array.',
    purpose: 'Updates stacks, queues, and ordered lists.',
    syntax: 'arr.push("new");\nconst copy = arr.slice(0, 2);',
    codeExample: `const list = ["HTML", "CSS"];
list.push("JS");
const removed = list.pop();

console.log("After push & pop:", JSON.stringify(list));
console.log("Removed:", removed);`,
    executionSteps: [
      'push("JS") adds "JS" at the end.',
      'pop() removes and returns "JS".',
      'list returns to ["HTML", "CSS"].',
    ],
    expectedOutput: 'After push & pop: ["HTML","CSS"]\nRemoved: JS',
    useCases: ['Undo stacks, recently viewed history queues'],
    tips: ['Use slice() when you want a non-mutating subarray copy; splice() mutates in place.'],
    commonMistakes: ['Confusing slice (non-mutating copy) with splice (mutates original array).'],
    relatedIds: ['js-arrays-basics', 'js-spread-rest'],
    quiz: {
      id: 'q-js-array-mutators',
      question: 'Which method copies part of an array WITHOUT mutating the original array?',
      options: ['slice()', 'splice()', 'push()', 'pop()'],
      correctIndex: 0,
      explanation: 'slice() returns a shallow copy of a portion of an array without changing the original.',
    },
  },
  {
    id: 'js-array-map-filter',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'map() & filter()',
    subtitle: 'Transforming every item or keeping matching items immutably',
    difficulty: 'Intermediate',
    keywords: ['map', 'filter', 'immutable', 'transform'],
    explanation:
      'map() creates a new array of the same length by transforming each element. filter() creates a new array containing only items where the callback returns truthy.',
    purpose: 'Powers search filtering, data transformation, and UI list rendering.',
    syntax: 'const titles = lessons.filter(l => l.tech === "css").map(l => l.title);',
    codeExample: `const scores = [45, 82, 91, 60, 74];
const passing = scores.filter((s) => s >= 70);
const labels = passing.map((s) => \`\${s}%\`);

console.log("Passing:", JSON.stringify(passing));
console.log("Labels:", JSON.stringify(labels));`,
    executionSteps: [
      'filter keeps scores >= 70: [82, 91, 74].',
      'map formats each passing score with a % sign.',
    ],
    expectedOutput: 'Passing: [82,91,74]\nLabels: ["82%","91%","74%"]',
    useCases: ['Filtering search results, converting raw records to UI labels'],
    tips: ['Always return a value from your map() and filter() callbacks!'],
    commonMistakes: ['Using map() just for side effects instead of forEach(), or forgetting the return keyword inside { }.'],
    relatedIds: ['js-array-reduce', 'js-array-find'],
    quiz: {
      id: 'q-js-map-filter',
      question: 'What does [1, 2, 3, 4].filter(n => n > 2) return?',
      options: ['[3, 4]', '[false, false, true, true]', '[1, 2]', '4'],
      correctIndex: 0,
      explanation: 'filter() returns a new array containing only elements for which the callback returns true.',
    },
  },
  {
    id: 'js-array-reduce',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'reduce()',
    subtitle: 'Folding an array down into a single sum, count, or grouped object',
    difficulty: 'Intermediate',
    keywords: ['reduce', 'accumulator', 'sum', 'group'],
    explanation:
      'reduce() walks through an array carrying an accumulator value from step to step, turning a list into a total sum, average, or lookup map.',
    purpose: 'Aggregates totals, counts, and grouped statistics from arrays.',
    syntax: 'const total = nums.reduce((acc, val) => acc + val, 0);',
    codeExample: `const modules = [
  { name: "HTML", count: 22 },
  { name: "CSS", count: 17 },
  { name: "JS", count: 63 },
];

const total = modules.reduce((sum, m) => sum + m.count, 0);
console.log("Total items:", total);`,
    executionSteps: [
      'Initializes accumulator sum at 0.',
      'Adds 22, then 17, then 63.',
      'Returns 102.',
    ],
    expectedOutput: 'Total items: 102',
    useCases: ['Shopping cart totals, category counts, grouping records'],
    tips: ['Always pass an explicit initial value (such as 0 or {}) as the second argument to reduce().'],
    commonMistakes: ['Forgetting to return the accumulator inside a multi-line reduce callback.'],
    relatedIds: ['js-array-map-filter', 'js-array-find'],
    quiz: {
      id: 'q-js-reduce',
      question: 'Why should you always pass an initial value (like 0) as the second argument to .reduce()?',
      options: [
        'It ensures consistent accumulator types and prevents errors on empty arrays',
        'It makes reduce mutate the array',
        'It skips the last item',
        'It is required for arrow functions',
      ],
      correctIndex: 0,
      explanation: 'Without an initial value, reduce() crashes on an empty array and uses the first item as the initial accumulator.',
    },
  },
  {
    id: 'js-array-find',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'find, findIndex, some & every',
    subtitle: 'Searching arrays for matching elements and testing boolean conditions',
    difficulty: 'Beginner',
    keywords: ['find', 'findIndex', 'some', 'every', 'includes'],
    explanation:
      'find() returns the first matching item (or undefined). some() returns true if at least one item matches; every() returns true only if all items match.',
    purpose: 'Looks up records by ID and checks dataset conditions efficiently.',
    syntax: 'const lesson = lessons.find(l => l.id === "html-div");',
    codeExample: `const lessons = [
  { id: "html-p", done: true },
  { id: "html-a", done: false },
];

console.log("Found:", lessons.find((l) => l.id === "html-a")?.id);
console.log("Any done?", lessons.some((l) => l.done));
console.log("All done?", lessons.every((l) => l.done));`,
    executionSteps: [
      'find locates the object with id === "html-a".',
      'some returns true because at least one lesson is done.',
      'every returns false because not all lessons are done.',
    ],
    expectedOutput: 'Found: html-a\nAny done? true\nAll done? false',
    useCases: ['Route lookup by topic ID, quiz validation checks'],
    tips: ['Always handle undefined when using .find()—combine with ?. or an if check.'],
    commonMistakes: ['Using .filter(...)[0] when .find(...) stops early and is cleaner.'],
    relatedIds: ['js-array-map-filter', 'js-nullish-optional'],
    quiz: {
      id: 'q-js-find',
      question: 'What does Array.prototype.find() return if no element matches the predicate?',
      options: ['undefined', 'null', '-1', '[]'],
      correctIndex: 0,
      explanation: 'find() returns the first matching element, or undefined if none match.',
    },
  },
  {
    id: 'js-array-sort',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'sort() & toSorted()',
    subtitle: 'Sorting strings and numbers accurately without alphabetic pitfalls',
    difficulty: 'Intermediate',
    keywords: ['sort', 'toSorted', 'reverse', 'comparator'],
    explanation:
      'Default .sort() converts elements to strings—so [10, 2, 1].sort() gives [1, 10, 2]! Always pass a numeric comparator (a, b) => a - b. Modern .toSorted() returns a sorted copy without mutating.',
    purpose: 'Ranks search results, scores, and alphabetical directories.',
    syntax: 'const sorted = [...nums].sort((a, b) => a - b);',
    codeExample: `const scores = [100, 25, 9, 42];
const ascending = [...scores].sort((a, b) => a - b);

console.log("Original untouched:", JSON.stringify(scores));
console.log("Numeric ascending:", JSON.stringify(ascending));`,
    executionSteps: [
      '[...scores] creates a shallow copy so the original array stays intact.',
      'Comparator (a, b) => a - b sorts numerically: 9, 25, 42, 100.',
    ],
    expectedOutput: 'Original untouched: [100,25,9,42]\nNumeric ascending: [9,25,42,100]',
    useCases: ['Ranking search relevance scores, sorting leaderboards'],
    tips: ['Use [...arr].sort(...) or arr.toSorted(...) to avoid mutating state arrays in place.'],
    commonMistakes: ['Calling numbers.sort() with no comparator function.'],
    relatedIds: ['js-spread-rest', 'js-array-map-filter'],
    quiz: {
      id: 'q-js-sort',
      question: 'Why does [10, 2, 30].sort() produce [10, 2, 30] instead of [2, 10, 30]?',
      options: [
        'Without a comparator, sort() compares values alphabetically as strings',
        'sort() only sorts descending',
        'JavaScript cannot sort numbers',
        'sort() ignores two-digit numbers',
      ],
      correctIndex: 0,
      explanation: 'By default, Array.prototype.sort() converts items to strings ("10" < "2" < "30"). Always supply (a, b) => a - b for numbers.',
    },
  },
  {
    id: 'js-spread-rest',
    tech: 'javascript',
    categoryId: 'js-arrays',
    categoryName: 'Arrays',
    title: 'Spread (...) & Array Destructuring',
    subtitle: 'Copying/merging arrays cleanly and unpacking values into variables',
    difficulty: 'Beginner',
    keywords: ['spread', 'destructuring', '...', 'merge', 'unpack'],
    explanation:
      'Array destructuring unpacks elements by position: const [first, second] = arr. The spread operator (...) expands an array to copy, merge, or add items immutably.',
    purpose: 'Writes clean immutable array updates and concise variable unpacking.',
    syntax: 'const merged = [...a, ...b];\nconst [head, ...tail] = merged;',
    codeExample: `const core = ["HTML", "CSS"];
const full = [...core, "JavaScript"];
const [first, second, third] = full;

console.log("Full:", JSON.stringify(full));
console.log("First & Third:", first, "&", third);`,
    executionSteps: [
      '[...core, "JavaScript"] creates a new array without mutating core.',
      'Destructuring extracts "HTML", "CSS", and "JavaScript" into named constants.',
    ],
    expectedOutput: 'Full: ["HTML","CSS","JavaScript"]\nFirst & Third: HTML & JavaScript',
    useCases: ['Immutable React/UI state updates, swapping variables'],
    tips: ['Remember spread makes a shallow copy (one level deep).'],
    commonMistakes: ['Confusing spread (expanding values on the right side) with rest (collecting values on the left side).'],
    relatedIds: ['js-obj-destructuring', 'js-parameters'],
    quiz: {
      id: 'q-js-spread',
      question: 'What is stored in second after const [first, second] = ["HTML", "CSS", "JS"];?',
      options: ['"CSS"', '"HTML"', '["CSS", "JS"]', '"JS"'],
      correctIndex: 0,
      explanation: 'Array destructuring assigns elements by position: first = "HTML", second = "CSS".',
    },
  },
];

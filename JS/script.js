// DATA
const QUESTIONS = {
  "JavaScript": [
    // EASY 
    { id: 1,  q: "Which method removes the last element from an array and returns it?", options: ["shift()", "pop()", "splice()", "slice()"], answer: 1, difficulty: "easy" },
    { id: 2,  q: "What does '===' check that '==' does not?", options: ["Value only", "Type only", "Both type and value", "Reference only"], answer: 2, difficulty: "easy" },
    { id: 3,  q: "Which keyword declares a block-scoped variable in modern JavaScript?", options: ["var", "let", "def", "dim"], answer: 1, difficulty: "easy" },
    { id: 4,  q: "What does 'NaN' stand for?", options: ["Null and None", "Not a Number", "New and Null", "No assigned Name"], answer: 1, difficulty: "easy" },
    { id: 5,  q: "How do you write a single-line comment in JavaScript?", options: ["<!-- comment -->", "# comment", "// comment", "/* comment */"], answer: 2, difficulty: "easy" },
    { id: 6,  q: "Which method adds one or more elements to the end of an array?", options: ["push()", "append()", "add()", "insert()"], answer: 0, difficulty: "easy" },
    { id: 7,  q: "What value does an uninitialized variable hold in JavaScript?", options: ["null", "0", "undefined", "false"], answer: 2, difficulty: "easy" },
    //   MEDIUM
    { id: 8,  q: "What is the output of typeof null in JavaScript?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], answer: 2, difficulty: "medium" },
    { id: 9,  q: "Which of these is NOT a JavaScript primitive type?", options: ["string", "symbol", "array", "bigint"], answer: 2, difficulty: "medium" },
    { id: 10, q: "What does the spread operator (...) do when used with an array?", options: ["Sorts the array", "Expands elements into individual values", "Reverses the array", "Creates a deep copy only"], answer: 1, difficulty: "medium" },
    { id: 11, q: "Which Array method returns a new array with only the elements that pass a test?", options: ["map()", "reduce()", "filter()", "find()"], answer: 2, difficulty: "medium" },
    { id: 12, q: "What is 'event delegation' in JavaScript?", options: ["Passing events between files", "Attaching a listener to a parent to handle child events", "Blocking default browser behavior", "Cloning event objects"], answer: 1, difficulty: "medium" },
    { id: 13, q: "What does Promise.all() do?", options: ["Runs promises one after another", "Returns the first settled promise", "Resolves when all promises resolve, rejects if any rejects", "Ignores rejected promises"], answer: 2, difficulty: "medium" },
    { id: 14, q: "Which statement correctly describes 'hoisting'?", options: ["Variables move to the bottom of scope", "var declarations are moved to the top of their scope", "Functions cannot be called before declaration", "let and const are hoisted and initialized"], answer: 1, difficulty: "medium" },
    //   HARD
    { id: 15, q: "What does the 'bind()' method return?", options: ["The result of calling the function", "A new function with 'this' bound", "An array of arguments", "A Promise"], answer: 1, difficulty: "hard" },
    { id: 16, q: "What is a closure in JavaScript?", options: ["A function with no return value", "A function accessing variables from its outer scope", "A sealed object", "A callback function"], answer: 1, difficulty: "hard" },
    { id: 17, q: "What is the output of: (function(){ return typeof arguments; })()", options: ["'array'", "'object'", "'undefined'", "'arguments'"], answer: 1, difficulty: "hard" },
    { id: 18, q: "Which describes the Temporal Dead Zone (TDZ)?", options: ["Memory freed after a variable is deleted", "Period between entering scope and let/const being initialized", "Time a Promise stays pending", "Delay before garbage collection runs"], answer: 1, difficulty: "hard" },
    { id: 19, q: "What does Object.freeze() prevent?", options: ["The object from being passed to functions", "New properties being added and existing ones being modified", "The object from being logged", "Prototype chain lookups"], answer: 1, difficulty: "hard" },
    { id: 20, q: "What is a WeakMap in JavaScript?", options: ["A Map with limited size", "A Map whose keys are weakly referenced and must be objects", "A read-only Map", "A Map that auto-sorts keys"], answer: 1, difficulty: "hard" },
  ],
  "CSS": [
    // EASY
    { id: 21, q: "Which CSS property controls the stacking order of elements?", options: ["stack-order", "z-index", "layer", "depth"], answer: 1, difficulty: "easy" },
    { id: 22, q: "What does 'em' unit refer to in CSS?", options: ["Root element font size", "Parent element font size", "Viewport width", "Pixel density"], answer: 1, difficulty: "easy" },
    { id: 23, q: "Which property changes the text color of an element?", options: ["font-color", "text-color", "color", "foreground"], answer: 2, difficulty: "easy" },
    { id: 24, q: "What does the CSS 'box-sizing: border-box' rule do?", options: ["Adds a visible border", "Includes padding and border in the element's total width/height", "Resets margins to zero", "Hides overflow content"], answer: 1, difficulty: "easy" },
    { id: 25, q: "Which value of 'display' makes an element a flex container?", options: ["block", "inline", "flex", "grid"], answer: 2, difficulty: "easy" },
    { id: 26, q: "What CSS property adds space inside an element's border?", options: ["margin", "gap", "padding", "spacing"], answer: 2, difficulty: "easy" },
    { id: 27, q: "How do you select all <p> elements inside a <div> in CSS?", options: ["div + p", "div > p", "div p", "div.p"], answer: 2, difficulty: "easy" },
    //  MEDIUM
    { id: 28, q: "Which flexbox property aligns items along the cross axis?", options: ["justify-content", "align-items", "flex-direction", "flex-wrap"], answer: 1, difficulty: "medium" },
    { id: 29, q: "What is the default value of the 'position' property?", options: ["relative", "absolute", "static", "fixed"], answer: 2, difficulty: "medium" },
    { id: 30, q: "What does 'rem' unit refer to in CSS?", options: ["Relative to parent font size", "Relative to root element font size", "Responsive em unit", "Viewport-relative measurement"], answer: 1, difficulty: "medium" },
    { id: 31, q: "Which CSS pseudo-class targets an element when it receives keyboard focus?", options: [":hover", ":active", ":focus", ":visited"], answer: 2, difficulty: "medium" },
    { id: 32, q: "What does 'position: sticky' do?", options: ["Fixes element to the viewport always", "Element scrolls normally until a threshold, then sticks", "Removes element from document flow", "Same as position: relative"], answer: 1, difficulty: "medium" },
    { id: 33, q: "Which grid property defines the number and size of columns?", options: ["grid-template-rows", "grid-column-gap", "grid-template-columns", "grid-auto-flow"], answer: 2, difficulty: "medium" },
    { id: 34, q: "What does the CSS 'cascade' refer to?", options: ["Animated waterfall transitions", "The priority order for applying conflicting style rules", "A method to chain selectors", "Inherited styles from HTML"], answer: 1, difficulty: "medium" },
    //  HARD 
    { id: 35, q: "Which selector has the highest specificity?", options: ["Element selector", "Class selector", "ID selector", "Inline style"], answer: 3, difficulty: "hard" },
    { id: 36, q: "What does 'will-change' do?", options: ["Defines animation end state", "Hints browser to optimize transitions", "Sets transform origin", "Triggers GPU rendering always"], answer: 1, difficulty: "hard" },
    { id: 37, q: "What is a 'stacking context' in CSS?", options: ["A block formatting context for floats", "A three-dimensional conceptual space in which z-index is evaluated", "A new CSS grid scope", "A layer created by opacity: 1"], answer: 1, difficulty: "hard" },
    { id: 38, q: "What does 'contain: layout' do?", options: ["Prevents child overflow", "Isolates layout calculations so changes don't affect outside elements", "Forces block display", "Locks element dimensions"], answer: 1, difficulty: "hard" },
    { id: 39, q: "Which CSS function applies a hardware-accelerated 2D translation?", options: ["translate()", "transform: move()", "position: translate()", "offset()"], answer: 0, difficulty: "hard" },
    { id: 40, q: "What is the 'logical properties' feature in CSS (e.g. margin-inline-start)?", options: ["Properties that depend on JavaScript logic", "Direction-agnostic properties that adapt to writing mode and text direction", "Custom properties set via @property", "Shorthand for multiple margins"], answer: 1, difficulty: "hard" },
  ],
  "HTML": [
    // EASY
    { id: 41, q: "Which tag creates a semantic navigation section?", options: ["<div class='nav'>", "<navigation>", "<nav>", "<menu>"], answer: 2, difficulty: "easy" },
    { id: 42, q: "What attribute makes an input field required in a form?", options: ["mandatory", "required", "validate", "must"], answer: 1, difficulty: "easy" },
    { id: 43, q: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1, difficulty: "easy" },
    { id: 44, q: "What does the 'alt' attribute on an <img> tag provide?", options: ["An alternate image source", "A tooltip on hover", "Accessible text description of the image", "The image caption"], answer: 2, difficulty: "easy" },
    { id: 45, q: "Which HTML5 element represents the main content of the page?", options: ["<content>", "<body>", "<main>", "<section>"], answer: 2, difficulty: "easy" },
    { id: 46, q: "Which input type shows a date picker in modern browsers?", options: ["type='calendar'", "type='date'", "type='datetime'", "type='picker'"], answer: 1, difficulty: "easy" },
    { id: 47, q: "What does the <figure> element represent?", options: ["Only images", "Self-contained content optionally with a caption", "A decorative frame", "A chart or graph only"], answer: 1, difficulty: "easy" },
    //  MEDIUM
    { id: 48, q: "What does the 'defer' attribute on a script tag do?", options: ["Blocks parsing until loaded", "Executes after DOM is parsed", "Loads asynchronously without order guarantee", "Disables the script"], answer: 1, difficulty: "medium" },
    { id: 49, q: "Which element is used for machine-readable dates?", options: ["<date>", "<time>", "<datetime>", "<span>"], answer: 1, difficulty: "medium" },
    { id: 50, q: "What is the difference between 'async' and 'defer' script attributes?", options: ["They are identical", "async executes immediately on load; defer waits for DOM parsing", "defer executes immediately; async waits", "Neither affects execution order"], answer: 1, difficulty: "medium" },
    { id: 51, q: "Which element should wrap a group of radio buttons for accessibility?", options: ["<div>", "<section>", "<fieldset>", "<form>"], answer: 2, difficulty: "medium" },
    { id: 52, q: "What does the 'rel=noopener' attribute on a link prevent?", options: ["Search engines from following the link", "The new page accessing the opener via window.opener", "The link from opening in a new tab", "Cookie sharing between pages"], answer: 1, difficulty: "medium" },
    { id: 53, q: "Which meta tag makes a page responsive on mobile devices?", options: ["<meta name='mobile' content='true'>", "<meta name='viewport' content='width=device-width, initial-scale=1'>", "<meta name='responsive' content='yes'>", "<meta name='screen' content='fit'>"], answer: 1, difficulty: "medium" },
    { id: 54, q: "What is the purpose of the <template> element?", options: ["Applies a visual template", "Holds inert HTML not rendered until activated by JavaScript", "Creates repeating table rows", "Defines a page skeleton for CSS"], answer: 1, difficulty: "medium" },
    //  HARD 
    { id: 55, q: "What is the purpose of the 'aria-live' attribute?", options: ["Animate elements", "Announce dynamic changes to screen readers", "Trigger live events", "Stream audio"], answer: 1, difficulty: "hard" },
    { id: 56, q: "What does the 'tabindex=-1' attribute do?", options: ["Removes the element from the page", "Makes element focusable programmatically but not via tab key", "Sets tab order priority to lowest", "Disables all keyboard interaction"], answer: 1, difficulty: "hard" },
    { id: 57, q: "Which HTML attribute links a <label> to its form control without wrapping it?", options: ["name", "id", "for", "bind"], answer: 2, difficulty: "hard" },
    { id: 58, q: "What is the purpose of the 'srcset' attribute on an <img>?", options: ["Provides fallback images for broken links", "Lets the browser choose an appropriate image based on device resolution/size", "Lists alternate formats for the image", "Defines responsive breakpoints for layout"], answer: 1, difficulty: "hard" },
    { id: 59, q: "What does the 'crossorigin' attribute on a <script> tag control?", options: ["Whether the script runs cross-browser", "CORS settings for fetching the external script resource", "Enabling cross-tab communication", "Content Security Policy enforcement"], answer: 1, difficulty: "hard" },
    { id: 60, q: "Which element semantically represents a self-contained piece of content that could be syndicated independently?", options: ["<section>", "<aside>", "<article>", "<div>"], answer: 2, difficulty: "hard" },
  ],
  "General CS": [
    //  EASY
    { id: 61, q: "Which data structure follows LIFO order?", options: ["Queue", "Stack", "Linked List", "Heap"], answer: 1, difficulty: "easy" },
    { id: 62, q: "What does REST stand for?", options: ["Real-time Execution State Transfer", "Representational State Transfer", "Remote Endpoint Service Transfer", "Reliable Entity State Transfer"], answer: 1, difficulty: "easy" },
    { id: 63, q: "Which data structure follows FIFO order?", options: ["Stack", "Tree", "Queue", "Graph"], answer: 2, difficulty: "easy" },
    { id: 64, q: "What is an algorithm?", options: ["A programming language feature", "A step-by-step procedure to solve a problem", "A type of database", "A hardware component"], answer: 1, difficulty: "easy" },
    { id: 65, q: "What does 'CPU' stand for?", options: ["Central Processing Unit", "Core Programming Utility", "Computer Protocol Unit", "Central Program Uploader"], answer: 0, difficulty: "easy" },
    { id: 66, q: "What is the base of the binary number system?", options: ["8", "10", "2", "16"], answer: 2, difficulty: "easy" },
    { id: 67, q: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "High Traffic Transport Process", "Hybrid Text Transfer Protocol", "HyperText Transmission Path"], answer: 0, difficulty: "easy" },
    //  MEDIUM
    { id: 68, q: "What is the time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: 2, difficulty: "medium" },
    { id: 69, q: "What is memoization?", options: ["Storing function results to avoid recomputation", "Allocating memory blocks", "Writing code comments", "Compressing data"], answer: 0, difficulty: "medium" },
    { id: 70, q: "Which sorting algorithm has an average time complexity of O(n log n)?", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], answer: 2, difficulty: "medium" },
    { id: 71, q: "What is a hash collision?", options: ["A server crash caused by too many requests", "When two different inputs produce the same hash output", "An error when hashing null values", "A failed encryption attempt"], answer: 1, difficulty: "medium" },
    { id: 72, q: "What does 'DNS' stand for and what does it do?", options: ["Domain Name System — translates domain names to IP addresses", "Data Network Service — routes packets", "Digital Node Structure — indexes websites", "Distributed Name Server — caches HTML"], answer: 0, difficulty: "medium" },
    { id: 73, q: "What is the difference between a process and a thread?", options: ["They are the same thing", "A process is an independent program; a thread is a unit of execution within a process", "A thread is heavier than a process", "Processes share memory by default; threads do not"], answer: 1, difficulty: "medium" },
    { id: 74, q: "What is a linked list?", options: ["A list stored in contiguous memory", "A data structure where each element points to the next", "An array with named indexes", "A doubly-nested array"], answer: 1, difficulty: "medium" },
    //  HARD 
    { id: 75, q: "In Big O notation, which is fastest for large n?", options: ["O(n log n)", "O(2^n)", "O(n²)", "O(log n)"], answer: 3, difficulty: "hard" },
    { id: 76, q: "What is a race condition?", options: ["An optimized parallel algorithm", "A bug from unsynchronized concurrent operations", "A type of infinite loop", "A memory leak pattern"], answer: 1, difficulty: "hard" },
    { id: 77, q: "What does the CAP theorem state?", options: ["A distributed system can guarantee Consistency, Availability, and Partition tolerance simultaneously", "A system can guarantee at most two of: Consistency, Availability, Partition tolerance", "Caching, API, and Persistence are required for scalability", "Concurrency Always causes Problems"], answer: 1, difficulty: "hard" },
    { id: 78, q: "What is tail call optimization?", options: ["Optimizing the last function in a file", "Reusing the current stack frame when a function returns a direct recursive call", "Inlining small functions at compile time", "Pruning unused branches in a call tree"], answer: 1, difficulty: "hard" },
    { id: 79, q: "What is the difference between deep copy and shallow copy?", options: ["They are identical for primitive types only", "Shallow copy duplicates only the top-level structure; deep copy recursively duplicates nested objects", "Deep copy is faster than shallow copy", "Shallow copy creates a reference; deep copy creates a link"], answer: 1, difficulty: "hard" },
    { id: 80, q: "What is the purpose of a bloom filter?", options: ["To sort large datasets efficiently", "A probabilistic structure to test if an element is definitely not or possibly in a set", "To encrypt data with minimal overhead", "To balance binary search trees"], answer: 1, difficulty: "hard" },
  ]
};

const CATEGORIES = [
  { name: "JavaScript", icon: "⚡" },
  { name: "CSS",        icon: "🎨" },
  { name: "HTML",       icon: "🏗"  },
  { name: "General CS", icon: "🧠" },
];

const RESULTS = [
  { min: 90, title: "ELITE SPRINT",   sub: "Exceptional. Your knowledge is razor sharp.",    badge: "🏆" },
  { min: 70, title: "STRONG FINISH",  sub: "Solid performance. A few gaps to close.",         badge: "⭐" },
  { min: 50, title: "KEEP GRINDING",  sub: "Good base. Consistency will get you there.",       badge: "💪" },
  { min: 0,  title: "BACK TO BASICS", sub: "Every expert was once a beginner.",               badge: "📚" },
];

// STATE
let state = {
  category: null,
  difficulty: "all",
  questions: [],
  current: 0,
  answers: {},
  score: 0,
  correct: 0,
  wrong: 0,
  startTime: null,
  timer: null,
  timeLeft: 20,
  answered: false,
};

// PERSISTENCE
function saveProgress() {
  try {
    localStorage.setItem('mindsprint_state', JSON.stringify({
      category: state.category,
      difficulty: state.difficulty,
      current: state.current,
      answers: state.answers,
      score: state.score,
      correct: state.correct,
      wrong: state.wrong,
    }));
  } catch(e) {}
}

function loadProgress() {
  try {
    const saved = localStorage.getItem('mindsprint_state');
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  return null;
}

function clearProgress() {
  try { localStorage.removeItem('mindsprint_state'); } catch(e) {}
}

// SCREEN
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
}

// START SCREEN
function buildStartScreen() {
  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const qs = QUESTIONS[cat.name];
    const card = document.createElement('div');
    card.className = 'category-card';
    card.dataset.cat = cat.name;
    card.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${qs.length} questions</div>
    `;
    card.addEventListener('click', () => selectCategory(cat.name));
    grid.appendChild(card);
  });

  document.getElementById('diff-row').querySelectorAll('.diff-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.diff-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      state.difficulty = pill.dataset.diff;
    });
  });

  document.getElementById('btn-start').addEventListener('click', startQuiz);
}

function selectCategory(name) {
  state.category = name;
  document.querySelectorAll('.category-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.cat === name);
  });
  document.getElementById('btn-start').disabled = false;
}

// QUIZ LOGIC
function buildQuestions() {
  let qs = [...QUESTIONS[state.category]];
  if (state.difficulty !== 'all') {
    qs = qs.filter(q => q.difficulty === state.difficulty);
  }
  for (let i = qs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [qs[i], qs[j]] = [qs[j], qs[i]];
  }
  return qs;
}

function startQuiz() {
  state.questions = buildQuestions();
  if (!state.questions.length) { toast('No questions for this combo!'); return; }
  state.current = 0;
  state.answers = {};
  state.score = 0;
  state.correct = 0;
  state.wrong = 0;
  state.startTime = Date.now();
  state.answered = false;
  clearProgress();
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.current];
  const total = state.questions.length;
  state.answered = state.current in state.answers;
  state.timeLeft = 20;

  document.getElementById('q-counter').innerHTML = `<strong>${state.current + 1}</strong> / ${total}`;
  document.getElementById('progress-fill').style.width = ((state.current + 1) / total * 100) + '%';

  const tag = document.getElementById('diff-tag');
  tag.textContent = q.difficulty.toUpperCase();
  tag.className = 'diff-tag ' + q.difficulty;

  document.getElementById('question-text').textContent = q.q;

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${labels[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i));
    grid.appendChild(btn);
  });

  const fb = document.getElementById('feedback-bar');
  fb.className = 'feedback-bar';
  fb.textContent = '';

  if (state.answered) {
    applyAnswerState(state.answers[state.current]);
  }

  const prev = document.getElementById('btn-prev');
  const next = document.getElementById('btn-next');
  prev.disabled = state.current === 0;
  next.textContent = state.current === total - 1 ? 'FINISH →' : 'NEXT →';
  next.className = state.current === total - 1 ? 'btn-next final' : 'btn-next';

  updateScoreStrip();
  startTimer();
}

function startTimer() {
  clearInterval(state.timer);
  const badge = document.getElementById('timer-badge');
  if (state.answered) {
    badge.textContent = '✓';
    badge.className = 'timer-badge';
    return;
  }
  badge.className = 'timer-badge';
  badge.textContent = state.timeLeft;

  state.timer = setInterval(() => {
    state.timeLeft--;
    badge.textContent = state.timeLeft;
    if (state.timeLeft <= 5) badge.classList.add('urgent');
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      timeOut();
    }
  }, 1000);
}

function timeOut() {
  if (state.answered) return;
  state.answers[state.current] = -1;
  state.answered = true;
  applyAnswerState(-1);
  showFeedback(false, "⏱ Time's up! Moving on...");
  saveProgress();
  updateScoreStrip();
  document.getElementById('timer-badge').textContent = '0';
  document.getElementById('timer-badge').className = 'timer-badge';
}

function selectAnswer(idx) {
  if (state.answered) return;
  clearInterval(state.timer);
  state.answered = true;
  state.answers[state.current] = idx;
  const correct = state.questions[state.current].answer === idx;

  if (correct) {
    const pts = state.questions[state.current].difficulty === 'hard' ? 3
               : state.questions[state.current].difficulty === 'medium' ? 2 : 1;
    state.score += pts;
    state.correct++;
    showFeedback(true, '✓ Correct! +' + pts + ' point' + (pts > 1 ? 's' : ''));
  } else {
    state.wrong++;
    const correctOpt = state.questions[state.current].options[state.questions[state.current].answer];
    showFeedback(false, `✗ Wrong. Answer: ${correctOpt}`);
  }

  applyAnswerState(idx);
  updateScoreStrip();
  saveProgress();
  document.getElementById('timer-badge').textContent = '✓';
  document.getElementById('timer-badge').className = 'timer-badge';
}

function applyAnswerState(chosen) {
  const q = state.questions[state.current];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (chosen === -1) {
      if (i === q.answer) btn.classList.add('reveal-correct');
    } else {
      if (i === chosen && i === q.answer) btn.classList.add('correct');
      else if (i === chosen && i !== q.answer) btn.classList.add('wrong');
      else if (i === q.answer) btn.classList.add('reveal-correct');
    }
  });
}

function showFeedback(correct, msg) {
  const fb = document.getElementById('feedback-bar');
  fb.textContent = msg;
  fb.className = 'feedback-bar ' + (correct ? 'correct' : 'wrong') + ' show';
}

function updateScoreStrip() {
  const answered = Object.keys(state.answers).length;
  const acc = answered > 0 ? Math.round(state.correct / answered * 100) : null;
  document.getElementById('s-correct').textContent = state.correct;
  document.getElementById('s-wrong').textContent = state.wrong;
  document.getElementById('s-acc').textContent = acc !== null ? acc + '%' : '—';
  document.getElementById('s-score').textContent = state.score;
}

function goNext() {
  if (state.current < state.questions.length - 1) {
    clearInterval(state.timer);
    state.current++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function goPrev() {
  if (state.current > 0) {
    clearInterval(state.timer);
    state.current--;
    renderQuestion();
  }
}

// RESULTS
function finishQuiz() {
  clearInterval(state.timer);
  clearProgress();
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const pct = Math.round(state.correct / total * 100);
  const skipped = total - answered;

  document.getElementById('badge-ring').style.setProperty('--pct', pct + '%');
  document.getElementById('badge-pct').textContent = pct + '%';

  const res = RESULTS.find(r => pct >= r.min);
  document.getElementById('result-title').textContent = res.badge + ' ' + res.title;
  document.getElementById('result-sub').textContent = res.sub;

  document.getElementById('rs-correct').textContent = state.correct;
  document.getElementById('rs-wrong').textContent = state.wrong;
  document.getElementById('rs-skip').textContent = skipped;

  const elapsed = Math.round((Date.now() - state.startTime) / 1000);
  const avgTime = answered > 0 ? Math.round(elapsed / answered) : 0;
  document.getElementById('rs-time').textContent = avgTime + 's';

  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = '';
  state.questions.forEach((q, i) => {
    const chosen = state.answers[i];
    const ok = chosen === q.answer;
    const item = document.createElement('div');
    item.className = 'review-item';
    let chosenText = chosen === undefined ? 'Skipped'
                   : chosen === -1 ? 'Timed out'
                   : q.options[chosen];
    item.innerHTML = `
      <div class="review-dot ${ok ? 'ok' : 'bad'}"></div>
      <div>
        <div class="review-q">${q.q}</div>
        <div class="review-a">${chosenText}</div>
        ${!ok ? `<div class="review-correct">✓ ${q.options[q.answer]}</div>` : ''}
      </div>
    `;
    reviewList.appendChild(item);
  });

  showScreen('results');
}

// KEYBOARD NAVIGATION
document.addEventListener('keydown', e => {
  if (!document.getElementById('screen-quiz').classList.contains('active')) return;
  if (e.key === 'ArrowRight' || e.key === 'Enter') { if (state.answered) goNext(); }
  if (e.key === 'ArrowLeft') goPrev();
  if (['1','2','3','4'].includes(e.key)) {
    const idx = parseInt(e.key) - 1;
    const btns = document.querySelectorAll('.option-btn');
    if (btns[idx] && !state.answered) btns[idx].click();
  }
});

// TOAST
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

// WIRE UP BUTTONS
document.getElementById('btn-next').addEventListener('click', () => {
  if (!state.answered) {
    state.answers[state.current] = undefined;
    state.answered = true;
    clearInterval(state.timer);
    document.getElementById('timer-badge').textContent = '→';
    document.getElementById('timer-badge').className = 'timer-badge';
    document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);
    const q = state.questions[state.current];
    document.querySelectorAll('.option-btn')[q.answer].classList.add('reveal-correct');
    showFeedback(false, '→ Skipped. Correct: ' + q.options[q.answer]);
    updateScoreStrip();
  } else {
    goNext();
  }
});

document.getElementById('btn-prev').addEventListener('click', goPrev);

document.getElementById('btn-restart').addEventListener('click', startQuiz);

document.getElementById('btn-home').addEventListener('click', () => {
  clearInterval(state.timer);
  clearProgress();
  state.category = null;
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('btn-start').disabled = true;
  showScreen('start');
});

// INIT
buildStartScreen();

const saved = loadProgress();
if (saved && saved.category) {
  state = { ...state, ...saved };
  state.questions = buildQuestions();
  selectCategory(saved.category);
  toast('Progress restored! Tap START to continue.');
}
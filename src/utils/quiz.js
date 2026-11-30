// Quiz construction, shuffling and localStorage helpers.

const STORAGE_KEY = "wavequiz.v1";

export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Returns questions with a display-order option list. Answer indices are
// remapped so the quiz UI never needs to know the original ordering.
export function prepareQuiz(pool, { shuffleQuestions = false, shuffleOptions = false } = {}) {
  const ordered = shuffleQuestions ? shuffle(pool) : [...pool];
  return ordered.map((question) => {
    const entries = question.options.map((text, index) => ({
      text,
      correct: index === question.answer,
    }));
    const displayOptions = shuffleOptions ? shuffle(entries) : entries;
    return {
      ...question,
      displayOptions,
      correctIndex: displayOptions.findIndex((option) => option.correct),
    };
  });
}

export function formatClock(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function percent(correct, total) {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

export function scoreAnswers(questions, answers, { negativeMarking = false } = {}) {
  let correct = 0;
  let unanswered = 0;
  questions.forEach((question, index) => {
    if (answers[index] == null) unanswered += 1;
    else if (answers[index] === question.correctIndex) correct += 1;
  });
  const incorrect = questions.length - correct - unanswered;
  return {
    correct,
    unanswered,
    incorrect,
    total: questions.length,
    percent: percent(correct, questions.length),
    points: correct - (negativeMarking ? incorrect : 0),
    maxScore: questions.length,
  };
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage can be unavailable (private mode, quota); the quiz still works.
  }
}

export function loadBests() {
  return readStore().bests || {};
}

export function bestKey(...parts) {
  return parts.join("::");
}

export function saveBest(key, result) {
  const store = readStore();
  const bests = store.bests || {};
  const previous = bests[key];
  const comparePoints = result.points != null && previous?.points != null;
  const resultValue = comparePoints ? result.points : result.percent;
  const previousValue = comparePoints ? previous.points : previous?.percent ?? -Infinity;
  if (!previous || resultValue > previousValue) {
    bests[key] = {
      correct: result.correct,
      total: result.total,
      percent: result.percent,
      points: result.points,
      at: Date.now(),
    };
    store.bests = bests;
    writeStore(store);
    return bests[key];
  }
  return previous;
}

export function loadSettings() {
  const defaults = { shuffleOptions: true };
  const saved = readStore().settings;
  return { ...defaults, ...(saved || {}) };
}

export function saveSettings(settings) {
  const store = readStore();
  store.settings = settings;
  writeStore(store);
}

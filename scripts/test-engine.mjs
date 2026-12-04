/**
 * MULTIVERSE engine test harness — no browser needed.
 * Simulates 600 random quiz sessions, verifies length, no repeats,
 * no dead ends, and normalized score bounds. Then force-tests all 30
 * characters with answer sets built from their own attribute profiles.
 * Run: node scripts/test-engine.mjs
 */
import { QUESTIONS } from '../src/data/questions.js';
import { FIRST_QUESTION_ID, FALLBACK_SEQUENCE } from '../src/data/questionBranches.js';
import { getNextQuestionId, SESSION_QUESTION_COUNT } from '../src/engine/adaptiveEngine.js';
import { calculatePersonalityProfile } from '../src/engine/personalityEngine.js';
import { matchCharacter, computeCharacterSimilarity } from '../src/engine/matchingEngine.js';
import { ATTRIBUTE_KEYS, CHARACTERS } from '../src/data/characters.js';

let failures = 0;
const check = (cond, label) => {
  if (!cond) { console.error('FAIL:', label); failures++; }
};

/* ---------- 1) Random session fuzzing ---------- */
let mulberry = 12345;
const rand = () => {
  mulberry = (mulberry + 0x6D2B79F5) | 0;
  let t = Math.imul(mulberry ^ (mulberry >>> 15), 1 | mulberry);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (n) => Math.floor(rand() * n);

const wins = {};
const sessions = 600;
for (let s = 0; s < sessions; s++) {
  const history = [{ questionId: FIRST_QUESTION_ID, selectedIndex: null }];
  const answers = [];
  let currentId = FIRST_QUESTION_ID;
  for (let step = 0; step < SESSION_QUESTION_COUNT; step++) {
    const q = QUESTIONS[currentId];
    check(q, `session ${s} step ${step}: question ${currentId} exists`);
    if (!q) break;
    const oi = pick(q.options.length);
    answers.push(q.options[oi]);
    history[step].selectedIndex = oi;
    if (step === SESSION_QUESTION_COUNT - 1) break;
    const visited = history.map((h) => h.questionId);
    const nextId = getNextQuestionId(currentId, oi, visited, step);
    check(nextId !== undefined, `session ${s}: getNextQuestionId returned undefined (dead end)`);
    check(!visited.includes(nextId) || nextId === null, `session ${s}: repeated question ${nextId}`);
    if (!nextId) break;
    history.push({ questionId: nextId, selectedIndex: null });
    currentId = nextId;
  }
  check(
    answers.length >= 10 && answers.length <= 15,
    `session ${s}: answered ${answers.length} questions (expected 10-15)`
  );
  const ids = history.map((h) => h.questionId);
  check(new Set(ids).size === ids.length, `session ${s}: duplicate question ids in history`);

  const profile = calculatePersonalityProfile(answers);
  for (const k of ATTRIBUTE_KEYS) {
    check(
      Number.isFinite(profile.normalized[k]) && profile.normalized[k] >= 0 && profile.normalized[k] <= 100,
      `session ${s}: normalized ${k} out of range: ${profile.normalized[k]}`
    );
  }
  const result = matchCharacter(profile);
  const name = result.character.name;
  wins[name] = (wins[name] || 0) + 1;
  check(result.similarity >= 0 && result.similarity <= 100, `session ${s}: similarity out of range`);
}

console.log(`\nFuzz: ${sessions} sessions OK (failures so far: ${failures})`);
const dist = Object.entries(wins).sort((a, b) => b[1] - a[1]);
console.log(`Distinct winners: ${dist.length}/30`);
console.log('Distribution:', dist.map(([n, c]) => `${n}:${c}`).join(', '));
check(dist.length === 30, `only ${dist.length}/30 characters reachable via random play`);

/* ---------- 2) Force-test each character ---------- */
console.log('\nForce test (beam search over quiz paths for each character): ');

/**
 * Beam search over the full branching quiz tree: explores answer paths,
 * scores each complete session by the engine's own similarity to the
 * target, and reports the best path found. A character "can win" if some
 * path makes it the #1 match.
 */
function findBestPathFor(target, beamWidth = 400) {
  // Beam state: { answers: [option objects], raw: {attr: n}, path: [ids], lastId }
  let beam = [{
    answers: [], raw: Object.fromEntries(ATTRIBUTE_KEYS.map((k) => [k, 0])),
    visitedIds: [FIRST_QUESTION_ID], lastId: FIRST_QUESTION_ID,
  }];
  let bestFound = null;
  let bestFoundScore = -Infinity;

  for (let step = 0; step < SESSION_QUESTION_COUNT; step++) {
    const nextBeam = [];
    for (const state of beam) {
      const q = QUESTIONS[state.lastId];
      if (!q) continue;
      q.options.forEach((opt, oi) => {
        const raw = { ...state.raw };
        for (const k of ATTRIBUTE_KEYS) raw[k] += opt.weights[k] || 0;
        const answers = [...state.answers, opt];
        if (step === SESSION_QUESTION_COUNT - 1) {
          const profile = calculatePersonalityProfile(answers);
          const result = matchCharacter(profile);
          const isTarget = result.character.id === target.id;
          const targetSim = computeCharacterSimilarity(
            profile.normalized, target.attributes
          );
          const scored = { answers, isTarget, targetSim };
          if (isTarget && result.similarity > bestFoundScore) {
            bestFoundScore = result.similarity;
            bestFound = scored;
          }
          if (isTarget) nextBeam.push({ ...state, answers, isTarget, targetSim, terminal: true });
          return;
        }
        const visited = [...state.visitedIds];
        const nextId = getNextQuestionId(state.lastId, oi, visited, step) ||
          FALLBACK_SEQUENCE.find((id) => !visited.includes(id)) || null;
        if (!nextId) return;
        nextBeam.push({ answers, raw, visitedIds: [...visited, nextId], lastId: nextId });
      });
    }
    // Prune: keep the beamWidth states with raw vectors closest to target
    nextBeam.sort((a, b) => {
      if (a.terminal && b.terminal) return 0;
      if (a.terminal) return -1;
      if (b.terminal) return 1;
      const da = ATTRIBUTE_KEYS.reduce((acc, k) => acc + Math.abs(a.raw[k] - target.attributes[k]), 0);
      const db = ATTRIBUTE_KEYS.reduce((acc, k) => acc + Math.abs(b.raw[k] - target.attributes[k]), 0);
      return da - db;
    });
    beam = nextBeam.slice(0, beamWidth);
    if (beam.length === 0) break;
  }
  return bestFound;
}

const neverWin = [];
for (const target of CHARACTERS) {
  const best = findBestPathFor(target);
  const ok = Boolean(best);
  if (!ok) neverWin.push({ target: target.name, got: best?.got });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${target.name} -> ${best ? `matched (${best.targetSim})` : 'no winning path found'}`);
}
check(neverWin.length === 0, `${neverWin.length} characters can never win`);

/* ---------- 3) No "favorite character" question ---------- */
const favText = Object.values(QUESTIONS).filter((q) =>
  /favorite|favourite|best character|most liked/i.test(q.text)
);
check(favText.length === 0, `found favorite-character questions: ${favText.map((q) => q.id)}`);

/* ---------- Summary ---------- */
console.log(`\n${failures === 0 && neverWin.length === 0 ? 'ALL TESTS PASS' : `${failures + neverWin.length} FAILURES`}`);
process.exit(failures === 0 && neverWin.length === 0 ? 0 : 1);

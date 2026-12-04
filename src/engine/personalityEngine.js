import { ATTRIBUTE_KEYS, ATTRIBUTE_LABELS } from '../data/characters.js';
import { QUESTIONS } from '../data/questions.js';
import { SESSION_QUESTION_COUNT } from './adaptiveEngine.js';

/**
 * Max raw score an attribute could accumulate in one session:
 * for each of the 12 session questions, the largest weight any option
 * in that question awards to this attribute. Used for absolute (not
 * min-max) normalization so a spiky profile keeps its shape.
 */
export function computeMaxAchievable() {
  const maxAchievable = {};
  for (const key of ATTRIBUTE_KEYS) maxAchievable[key] = 1;
  for (const q of Object.values(QUESTIONS)) {
    const best = {};
    for (const key of ATTRIBUTE_KEYS) {
      best[key] = Math.max(0, ...q.options.map((o) => o.weights[key] || 0));
    }
    for (const key of ATTRIBUTE_KEYS) maxAchievable[key] += best[key];
  }
  return maxAchievable;
}
const MAX_ACHIEVABLE = computeMaxAchievable();

export function createInitialScores() {
  return ATTRIBUTE_KEYS.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {});
}

/**
 * Computes raw and normalized (0-100) personality attribute scores
 * from the user's selected quiz answers.
 */
export function calculatePersonalityProfile(answers) {
  const raw = createInitialScores();

  for (const answer of answers) {
    if (!answer || !answer.weights) continue;
    for (const key of ATTRIBUTE_KEYS) {
      const weight = answer.weights[key] || 0;
      raw[key] += weight;
    }
  }

  const normalized = {};
  for (const key of ATTRIBUTE_KEYS) {
    // Absolute normalization against the maximum achievable score,
    // clamped to 0..100, so relative attribute shape is preserved.
    const ratio = raw[key] / MAX_ACHIEVABLE[key];
    normalized[key] = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  }

  const sortedAttributes = [...ATTRIBUTE_KEYS].sort(
    (a, b) => normalized[b] - normalized[a]
  );

  const primaryAttribute = sortedAttributes[0];
  const secondaryAttribute = sortedAttributes[1];

  return {
    raw,
    normalized,
    primaryAttribute,
    secondaryAttribute,
    primaryLabel: ATTRIBUTE_LABELS[primaryAttribute],
    secondaryLabel: ATTRIBUTE_LABELS[secondaryAttribute],
  };
}


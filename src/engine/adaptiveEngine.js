import { QUESTIONS } from '../data/questions.js';
import {
  FALLBACK_SEQUENCE,
  FIRST_QUESTION_ID,
  QUESTION_BRANCHES,
} from '../data/questionBranches.js';

export const SESSION_QUESTION_COUNT = 12;

export function getInitialQuestion() {
  return QUESTIONS[FIRST_QUESTION_ID];
}

/**
 * Determines the next unseen question ID based on the current question
 * and the selected option index, falling back to an unseen question
 * from FALLBACK_SEQUENCE so every session cleanly reaches 12 questions.
 */
export function getNextQuestionId(currentQuestionId, optionIndex, visitedIds, stepIndex) {
  // Always end on the finale question at the final step if not yet visited
  if (stepIndex === SESSION_QUESTION_COUNT - 2 && !visitedIds.includes('q12_finale')) {
    return 'q12_finale';
  }

  const branchTargets = QUESTION_BRANCHES[currentQuestionId] || [];
  const preferredId = branchTargets[optionIndex];

  if (preferredId && QUESTIONS[preferredId] && !visitedIds.includes(preferredId)) {
    return preferredId;
  }

  const fallbackId = FALLBACK_SEQUENCE.find(
    (id) => QUESTIONS[id] && !visitedIds.includes(id)
  );
  return fallbackId || null;
}


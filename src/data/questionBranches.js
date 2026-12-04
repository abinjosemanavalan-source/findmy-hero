export const FIRST_QUESTION_ID = 'q1_crisis';

/**
 * Adaptive branching map:
 * Given the current question ID and selected option index (0..3),
 * returns the preferred next question ID.
 */
export const QUESTION_BRANCHES = {
  q1_crisis: ['q2_protect', 'q2_analyze', 'q2_unite', 'q2_unconventional'],
  q2_protect: ['q3_sacrifice', 'q4_environment', 'q3_sacrifice', 'q7_solo_vs_team'],
  q2_analyze: ['q4_environment', 'q3_intel', 'q3_intel', 'q6_power'],
  q2_unite: ['q3_sacrifice', 'q3_intel', 'q7_solo_vs_team', 'q5_conflict'],
  q2_unconventional: ['q4_environment', 'q5_conflict', 'q8_flaw', 'q5_conflict'],
  q3_sacrifice: ['q6_power', 'q4_environment', 'q7_solo_vs_team', 'q5_conflict'],
  q3_intel: ['q5_conflict', 'q7_solo_vs_team', 'q8_flaw', 'q10_order'],
  q4_environment: ['q5_conflict', 'q6_power', 'q8_flaw', 'q9_legacy'],
  q5_conflict: ['q7_solo_vs_team', 'q6_power', 'q8_flaw', 'q9_legacy'],
  q6_power: ['q8_flaw', 'q11_intuition', 'q7_solo_vs_team', 'q9_legacy'],
  q7_solo_vs_team: ['q8_flaw', 'q10_order', 'q9_legacy', 'q11_intuition'],
  q8_flaw: ['q9_legacy', 'q11_intuition', 'q10_order', 'q9_legacy'],
  q9_legacy: ['q11_intuition', 'q10_order', 'q10_order', 'q12_finale'],
  q10_order: ['q11_intuition', 'q12_finale', 'q11_intuition', 'q12_finale'],
  q11_intuition: ['q12_finale', 'q12_finale', 'q12_finale', 'q12_finale'],
};

export const FALLBACK_SEQUENCE = [
  'q1_crisis',
  'q2_protect',
  'q2_analyze',
  'q2_unite',
  'q2_unconventional',
  'q3_sacrifice',
  'q3_intel',
  'q4_environment',
  'q5_conflict',
  'q6_power',
  'q7_solo_vs_team',
  'q8_flaw',
  'q9_legacy',
  'q10_order',
  'q11_intuition',
  'q12_finale',
];


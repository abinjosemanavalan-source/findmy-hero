import { ATTRIBUTE_KEYS, ATTRIBUTE_LABELS, CHARACTERS } from '../data/characters.js';

/**
 * Computes similarity (0..1) between a user's normalized 8-attribute vector
 * and a character's 8-attribute profile. Both vectors are z-score
 * standardized first, so similarity compares standardized profile SHAPE
 * (which attributes stand out, and by how much, relative to the vector's
 * own spread) rather than raw magnitude. The result is the Pearson
 * correlation between the two shape profiles, mapped from (-1..1) to 0..1.
 */
export function computeCharacterSimilarity(userVector, charVector) {
  const u = {};
  const c = {};
  let meanU = 0;
  let meanC = 0;
  for (const key of ATTRIBUTE_KEYS) {
    u[key] = userVector[key] ?? 50;
    c[key] = charVector[key] ?? 50;
    meanU += u[key];
    meanC += c[key];
  }
  meanU /= ATTRIBUTE_KEYS.length;
  meanC /= ATTRIBUTE_KEYS.length;

  let varU = 0;
  let varC = 0;
  for (const key of ATTRIBUTE_KEYS) {
    varU += (u[key] - meanU) ** 2;
    varC += (c[key] - meanC) ** 2;
  }
  const sdU = Math.sqrt(varU / ATTRIBUTE_KEYS.length) || 1;
  const sdC = Math.sqrt(varC / ATTRIBUTE_KEYS.length) || 1;

  let dot = 0;
  let magU = 0;
  let magC = 0;
  for (const key of ATTRIBUTE_KEYS) {
    const zu = (u[key] - meanU) / sdU;
    const zc = (c[key] - meanC) / sdC;
    dot += zu * zc;
    magU += zu * zu;
    magC += zc * zc;
  }

  const cosine = dot / (Math.sqrt(magU) * Math.sqrt(magC) || 1);
  return Math.max(0, Math.min(1, (cosine + 1) / 2));
}

/**
 * Compares all 30 character profiles deterministically and returns
 * the best match, runner-ups, and an original personality explanation.
 */
export function matchCharacter(personalityProfile) {
  const { normalized, primaryAttribute, secondaryAttribute } = personalityProfile;

  const ranked = CHARACTERS.map((character) => {
    const score = computeCharacterSimilarity(normalized, character.attributes);
    return {
      character,
      rawScore: score,
      similarity: Math.round(62 + score * 37),
    };
  }).sort((a, b) => b.rawScore - a.rawScore);

  const best = ranked[0];
  const primaryName = ATTRIBUTE_LABELS[primaryAttribute];
  const secondaryName = ATTRIBUTE_LABELS[secondaryAttribute];

  const explanation = `Your strongest traits are ${primaryName} (${normalized[primaryAttribute]}%) and ${secondaryName} (${normalized[secondaryAttribute]}%), aligning closely with ${best.character.name}'s ${best.character.personalityProfile.toLowerCase()} profile.`;

  return {
    character: best.character,
    similarity: best.similarity,
    explanation,
    topMatches: ranked.slice(0, 3),
    personalityProfile,
  };
}

// Smart French answer verification helper

/**
 * Normalize whitespace, curly/straight apostrophes, hyphens spacing, and trailing punctuation
 * while PRESERVING French diacritics (é, è, ê, ç, à, ù, etc.) because accents matter in French exams.
 */
export function normalizeFrenchInput(raw: string): string {
  return raw
    .trim()
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+([?!.,;:])/g, '$1')
    .replace(/[.。!！?？]+$/g, '')
    .trim()
    .toLowerCase();
}

export function stripDiacritics(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export interface AnswerEvalResult {
  isCorrect: boolean;
  accentWarning: boolean; // true if base letters match but diacritic/accent differs
}

export function evaluateFrenchAnswer(
  userInput: string,
  canonicalAnswer: string,
  acceptedAnswers?: string[]
): AnswerEvalResult {
  const userNorm = normalizeFrenchInput(userInput);
  if (!userNorm) {
    return { isCorrect: false, accentWarning: false };
  }

  const candidates = [canonicalAnswer, ...(acceptedAnswers ?? [])].map(
    normalizeFrenchInput
  );

  if (candidates.includes(userNorm)) {
    return { isCorrect: true, accentWarning: false };
  }

  const userStripped = stripDiacritics(userNorm);
  const accentMatch = candidates.some(
    (c) => stripDiacritics(c) === userStripped
  );

  return {
    isCorrect: false,
    accentWarning: accentMatch,
  };
}

export const MATCH_STATUS_ABANDONED = "Abandoned";

const PLACEHOLDER_RESULT_RE = /^-\s*v\s*-/i;

export const isMatchAbandoned = (status: string | undefined): boolean =>
  status?.trim() === MATCH_STATUS_ABANDONED;

export const resultTextMentionsAbandoned = (text: string): boolean =>
  /\babandon(ed)?\b/i.test(text);

export const isMeaningfulResultText = (text: string | undefined): boolean => {
  const trimmed = text?.trim() ?? "";
  if (!trimmed) {
    return false;
  }
  return !PLACEHOLDER_RESULT_RE.test(trimmed);
};

export const resolvePrimaryResultText = (
  result: string | undefined,
  resultShort?: string,
): string => {
  const full = result?.trim();
  if (full && isMeaningfulResultText(full)) {
    return full;
  }

  const short = resultShort?.trim();
  if (short) {
    return short;
  }

  if (full) {
    return full;
  }

  return "";
};

/**
 * Appends "| Abandoned" when the fixture is abandoned and copy does not already say so.
 */
export const withAbandonedInResultLine = (
  text: string | undefined,
  status: string | undefined,
): string => {
  if (!isMatchAbandoned(status)) {
    return text?.trim() ?? "";
  }

  const trimmed = text?.trim() ?? "";
  if (!trimmed || !isMeaningfulResultText(trimmed)) {
    return "Abandoned";
  }

  if (resultTextMentionsAbandoned(trimmed)) {
    return trimmed;
  }

  return `${trimmed} | Abandoned`;
};

export const formatResultHeadline = (
  match: {
    result?: string;
    resultShort?: string;
    status?: string;
  },
  fallback = "",
): string => {
  const primary = resolvePrimaryResultText(match.result, match.resultShort);
  const line = withAbandonedInResultLine(primary || undefined, match.status);
  return line || fallback;
};

export const formatClassicResultGradeHeader = (match: {
  result?: string;
  resultShort?: string;
  gradeName?: string;
  status?: string;
}): string => {
  const grade = match.gradeName?.trim() ?? "";
  const outcome = formatResultHeadline(match, isMatchAbandoned(match.status) ? "Abandoned" : "");
  if (!outcome && !grade) {
    return "";
  }
  if (!outcome) {
    return grade;
  }
  if (!grade) {
    return outcome;
  }
  return `${outcome} | ${grade}`;
};

/** Separate "ABANDONED" tag when there is no outcome line to annotate. */
export const shouldShowStandaloneAbandonedLabel = (match: {
  result?: string;
  resultShort?: string;
  status?: string;
}): boolean =>
  isMatchAbandoned(match.status) &&
  !isMeaningfulResultText(
    resolvePrimaryResultText(match.result, match.resultShort),
  ) &&
  !resultTextMentionsAbandoned(
    resolvePrimaryResultText(match.result, match.resultShort),
  );

export const resolveMatchResultFooterText = (match: {
  result?: string;
  resultShort?: string;
  status?: string;
}): string => {
  const line = formatResultHeadline(match);
  if (line) {
    return line;
  }
  return match.result?.trim() || "Match Status";
};
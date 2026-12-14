import {
  formatResultHeadline,
  isMatchAbandoned,
} from "../../matchResultCopy";

export const SCORELINE_RESULT_STATEMENT_LONG_THRESHOLD = 48;

export const resolveScorelineResultStatementText = (
  result: string | undefined,
  resultShort?: string,
  status?: string,
): string => {
  const line = formatResultHeadline({ result, resultShort, status });
  if (line) {
    return line;
  }
  if (isMatchAbandoned(status)) {
    return "Abandoned";
  }
  return "Result pending";
};

export const resolveScorelineResultStatementLength = (
  text: string,
): "normal" | "long" =>
  text.length > SCORELINE_RESULT_STATEMENT_LONG_THRESHOLD ? "long" : "normal";
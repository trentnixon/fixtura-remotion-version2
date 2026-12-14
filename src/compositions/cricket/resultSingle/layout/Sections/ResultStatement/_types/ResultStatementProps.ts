import { ResultSummary } from "../../../../types";

export interface ResultStatementShortProps {
  resultShort: string;
  delay: number;
  outerContainer: object;
}

export interface ResultStatementTextProps {
  resultSummary: ResultSummary;
  delay: number;
  outerContainer: object;
  CopyVariant?: string;
}

export interface ResultStatementClassicProps {
  result?: string;
  resultShort?: string;
  resultSummary?: ResultSummary;
  status?: string;
  height: number;
  delay: number;
}

export interface ResultStatementBrickWorkProps {
  result?: string;
  resultShort?: string;
  resultSummary?: ResultSummary;
  status?: string;
  height: number;
  delay: number;
}

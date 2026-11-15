import { MatchResult } from "../../../types";
import {
  formatDate,
  formatGroundLocation,
  truncateText,
} from "../../../../utils/utils-text";
import { formatLeftText } from "../../Sections/MatchHeader/_utils/helpers";

export const getBasicResultSingleTopMeta = (
  match: MatchResult,
): [string, string] => [
  formatDate(match.date),
  truncateText(formatGroundLocation(match.ground), 50),
];

export const getBasicResultSingleBottomMeta = (
  match: MatchResult,
): [string, string] => [
  formatLeftText(match.type, undefined, match.round),
  truncateText(match.gradeName, 50),
];

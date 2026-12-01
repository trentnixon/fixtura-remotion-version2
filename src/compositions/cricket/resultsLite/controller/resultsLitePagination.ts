import type { DivideFixturesBy } from "../../../../core/types/data/videoData";
import { RESULTS_LITE_PER_SCREEN } from "./resultsLiteConstants";

/**
 * Fixtures per screen from upstream `video.contentLayout.divideFixturesBy`.
 */
export const getResultsLiteFixturesPerScreenFromLayout = (
  fixturesLayout?: Partial<DivideFixturesBy> | Record<string, unknown>,
): number | undefined => {
  const value = fixturesLayout?.CricketResultsLite;
  if (typeof value === "number" && value > 0) {
    return value;
  }
  return undefined;
};

export const resolveResultsLiteFixturesPerScreen = (
  fixturesLayout:
    | Partial<DivideFixturesBy>
    | Record<string, unknown>
    | undefined,
  variantDefault?: number,
): number => {
  return (
    getResultsLiteFixturesPerScreenFromLayout(fixturesLayout) ??
    variantDefault ??
    RESULTS_LITE_PER_SCREEN
  );
};

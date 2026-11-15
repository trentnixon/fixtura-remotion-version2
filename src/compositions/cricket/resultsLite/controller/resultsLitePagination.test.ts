import { describe, expect, it } from "vitest";
import {
  getResultsLiteFixturesPerScreenFromLayout,
  resolveResultsLiteFixturesPerScreen,
} from "./resultsLitePagination";
import { RESULTS_LITE_PER_SCREEN } from "./resultsLiteConstants";

describe("resultsLitePagination", () => {
  it("reads CricketResultsLite from contentLayout", () => {
    expect(
      getResultsLiteFixturesPerScreenFromLayout({ CricketResultsLite: 4 }),
    ).toBe(4);
    expect(
      getResultsLiteFixturesPerScreenFromLayout({ CricketResultsLite: 2 }),
    ).toBe(2);
  });

  it("ignores invalid layout values", () => {
    expect(getResultsLiteFixturesPerScreenFromLayout({})).toBeUndefined();
    expect(
      getResultsLiteFixturesPerScreenFromLayout({ CricketResultsLite: 0 }),
    ).toBeUndefined();
  });

  it("resolves layout before variant default and global fallback", () => {
    expect(
      resolveResultsLiteFixturesPerScreen(
        { CricketResultsLite: 3 },
        6,
      ),
    ).toBe(3);
    expect(resolveResultsLiteFixturesPerScreen({}, 6)).toBe(6);
    expect(resolveResultsLiteFixturesPerScreen(undefined)).toBe(
      RESULTS_LITE_PER_SCREEN,
    );
  });
});

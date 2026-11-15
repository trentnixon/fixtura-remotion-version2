import { describe, expect, it } from "vitest";
import {
  resolveCompositionHeaderTitle,
  resolveScorelineHeaderDefaults,
} from "./resolveScorelineHeaderDefaults";

describe("resolveScorelineHeaderDefaults", () => {
  it("returns upcoming defaults for CricketUpcoming", () => {
    expect(resolveScorelineHeaderDefaults("CricketUpcoming")).toEqual({
      eyebrow: "Upcoming",
      title: "Upcoming Fixtures",
    });
  });

  it("falls back to results defaults for unknown compositions", () => {
    expect(resolveScorelineHeaderDefaults(undefined)).toEqual({
      eyebrow: "Results",
      title: "Weekend Results",
    });
  });

  it("uses canonical Results Lite title", () => {
    expect(resolveScorelineHeaderDefaults("CricketResultsLite")).toEqual({
      eyebrow: "Results",
      title: "Results",
    });
    expect(
      resolveCompositionHeaderTitle("CricketResultsLite", {
        videoTitle: "Results Lite",
        title: "Results Lite",
      }),
    ).toBe("Results");
  });

  it("uses canonical Top 5 batting title", () => {
    expect(resolveScorelineHeaderDefaults("CricketTop5Batting")).toEqual({
      eyebrow: "Top 5",
      title: "Top 5 Batsmen",
    });
    expect(
      resolveCompositionHeaderTitle("CricketTop5Batting", {
        videoTitle: "Top 5 Run Scorers",
        title: "Legacy",
      }),
    ).toBe("Top 5 Batsmen");
  });
});

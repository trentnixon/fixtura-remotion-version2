import { describe, expect, it } from "vitest";
import sampleResults from "../../../../../testData/samples/Cricket/Cricket_Results.json";
import { castToMatchResults } from "./calculations";

const assertPerformerOwned = (
  performances: { team: string }[],
  teamName: string,
) => {
  for (const performance of performances) {
    expect(performance.team).toBe(teamName);
  }
};

describe("castToMatchResults", () => {
  it("normalizes innings-grouped bowling onto the performing fixture team", () => {
    const [match] = castToMatchResults(sampleResults.data);

    assertPerformerOwned(
      match.homeTeam.battingPerformances,
      match.homeTeam.name,
    );
    assertPerformerOwned(
      match.homeTeam.bowlingPerformances,
      match.homeTeam.name,
    );
    assertPerformerOwned(
      match.awayTeam.battingPerformances,
      match.awayTeam.name,
    );
    assertPerformerOwned(
      match.awayTeam.bowlingPerformances,
      match.awayTeam.name,
    );

    expect(match.homeTeam.battingPerformances.length).toBeGreaterThan(0);
    expect(match.awayTeam.bowlingPerformances.length).toBeGreaterThan(0);
  });
});

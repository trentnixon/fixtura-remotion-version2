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
  it("normalizes innings-grouped bowling for single-result assets", () => {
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
  });
});

const SCORELINE_HEADER_DEFAULTS: Record<
  string,
  { eyebrow: string; title: string }
> = {
  CricketUpcoming: { eyebrow: "Upcoming", title: "Upcoming Fixtures" },
  CricketResults: { eyebrow: "Results", title: "Weekend Results" },
  CricketResultsLite: { eyebrow: "Results", title: "Results" },
  CricketResultSingle: { eyebrow: "Result", title: "Result" },
  CricketLadder: { eyebrow: "Ladder", title: "Ladder" },
  CricketTop5Batting: { eyebrow: "Top 5", title: "Top 5 Batsmen" },
  CricketTop5Bowling: { eyebrow: "Top 5", title: "Top 5 Bowling" },
  CricketBattingPerformances: {
    eyebrow: "Performances",
    title: "Top Batting",
  },
  CricketBowlingPerformances: {
    eyebrow: "Performances",
    title: "Top Bowling",
  },
  CricketRoster: { eyebrow: "Team", title: "Team Roster" },
  CricketTeamOfTheWeek: {
    eyebrow: "Team of the Week",
    title: "Team of the Week",
  },
};

export const resolveScorelineHeaderDefaults = (
  compositionId: string | undefined,
): { eyebrow: string; title: string } => {
  if (compositionId && SCORELINE_HEADER_DEFAULTS[compositionId]) {
    return SCORELINE_HEADER_DEFAULTS[compositionId];
  }

  return SCORELINE_HEADER_DEFAULTS.CricketResults;
};

/** Canonical on-canvas asset title (ignores legacy API videoTitle for fixed-title assets). */
export const resolveCompositionHeaderTitle = (
  compositionId: string | undefined,
  metadata: { videoTitle?: string; title?: string },
): string => {
  const defaults = resolveScorelineHeaderDefaults(compositionId);
  if (
    compositionId === "CricketResultSingle" ||
    compositionId === "CricketTop5Batting" ||
    compositionId === "CricketResultsLite"
  ) {
    return defaults.title;
  }
  return (
    metadata.videoTitle?.trim() || metadata.title?.trim() || defaults.title
  );
};

import type { ThemeComponentStyles } from "../../../types/TemplateThemeConfig";

const broadcastProScoreMatchTotal = {
  className: "font-teko text-5xl font-normal tracking-tight leading-none",
};

const broadcastProScoreMatchInnings = {
  className:
    "font-teko text-xl font-normal tracking-tight leading-none opacity-80",
};

const broadcastProScoreMatchYetToBat = {
  className: "font-teko text-2xl font-normal tracking-wider leading-none py-2",
};

const broadcastProScorePlayerPrimary = {
  className: "font-teko text-base font-bold tracking-tight leading-tight",
};

const broadcastProScorePlayerSuffix = {
  className:
    "font-teko text-sm font-normal tracking-tight leading-tight opacity-70",
};

const broadcastProScoreTableRank = {
  className:
    "font-rajdhani text-5xl font-normal tracking-tight leading-none uppercase",
};

const broadcastProScoreTableStat = {
  className: "font-rajdhani text-4xl font-normal tracking-tight leading-none",
};

const broadcastProScoreTablePoints = {
  className:
    "font-rajdhani text-5xl font-bold tracking-tight leading-none text-center",
};

const broadcastProScoreFeatured = {
  className: "font-teko text-7xl font-semibold tracking-tight leading-none",
};

const broadcastProScoreGrid = {
  className: "font-teko text-4xl font-semibold tracking-tight leading-none",
};

const broadcastProScorePerformances = {
  className: "font-teko text-6xl font-semibold tracking-tight leading-none",
};

const broadcastProScoreCompact = {
  className: "font-teko text-xl font-semibold tracking-tight leading-none",
};

const broadcastProScoreDivider = {
  className:
    "font-teko text-4xl font-bold italic uppercase tracking-tight leading-none",
};

const broadcastProScoreRosterIndex = {
  className:
    "font-teko font-normal uppercase leading-none tabular-nums tracking-tight",
};

const broadcastProVerdictBandHero = {
  className: "flex flex-col items-center justify-center gap-2 px-8 py-3",
};

const broadcastProVerdictBandCompact = {
  className: "flex items-center justify-center px-6 py-3",
};

const broadcastProVerdictBandAbandoned = {
  className: "flex flex-col items-center justify-center gap-1 px-6 py-3",
};

const broadcastProVerdictWinner = {
  className:
    "font-teko text-5xl font-normal uppercase tracking-tight leading-none text-center",
};

const broadcastProVerdictContext = {
  className:
    "font-rajdhani text-xl font-semibold uppercase tracking-[0.2em] leading-snug text-center",
};

const broadcastProVerdictLine = {
  className:
    "font-rajdhani text-2xl font-semibold italic tracking-wider leading-snug text-center",
};

const broadcastProVerdictStatus = {
  className:
    "font-rajdhani text-sm font-bold uppercase tracking-widest leading-snug",
};

const broadcastProVerdictFixtureResult = {
  className:
    "font-rajdhani text-3xl font-normal italic text-center tracking-wider leading-snug",
};

const broadcastProCrestWellCompact = {
  className:
    "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm",
};

const broadcastProCrestWellRow = {
  className: "flex flex-shrink-0 items-center justify-center",
};

const broadcastProCrestWellFixture = {
  className:
    "flex flex-shrink-0 items-center justify-center overflow-hidden rounded-sm",
};

const broadcastProCrestWellGrid = {
  className:
    "flex shrink-0 items-center justify-center overflow-hidden shadow-inner",
};

const broadcastProCrestWellFeatured = {
  className:
    "flex shrink-0 items-center justify-center overflow-hidden shadow-inner",
};

const broadcastProCrestWellRosterHome = {
  className: "mb-4 flex h-32 w-32 items-center justify-center",
};

const broadcastProCrestWellRosterAway = {
  className: "mb-3 flex h-24 w-24 items-center justify-center",
};

const broadcastProMatchupFixture = {
  className:
    "flex w-full min-w-0 flex-shrink-0 items-start justify-between gap-3 md:gap-4",
};

const broadcastProMatchupResultStack = {
  className: "flex min-h-0 w-full flex-1 flex-col gap-2 overflow-hidden",
};

const broadcastProMatchupResultTeamSeparator = {
  className: "flex w-full shrink-0 flex-col py-2",
};

const broadcastProMatchupRosterSidebar = {
  className: "flex flex-col gap-4",
};

const broadcastProMatchupSideFixtureHome = {
  className: "flex min-w-0 flex-1 items-center gap-4",
};

const broadcastProMatchupSideFixtureAway = {
  className: "flex min-w-0 flex-1 items-center justify-end gap-4 text-right",
};

const broadcastProMatchupRoleLabel = {
  className:
    "font-rajdhani text-sm font-bold uppercase tracking-widest opacity-80",
};

const broadcastProMatchupDividerSlot = {
  className:
    "flex flex-shrink-0 self-center items-center justify-center px-2 md:px-3",
};

const broadcastProMatchupDividerVersus = {
  className: "font-teko mb-1.5 text-2xl italic sm:text-3xl",
};

const broadcastProMatchupFixtureTeamName = {
  className: "font-rajdhani font-normal uppercase leading-none tracking-wide",
};

const broadcastProLadderZoneRankLeader = {
  className: "flex w-20 flex-shrink-0 items-center justify-center",
};

const broadcastProLadderZoneRankDefault = {
  className: "flex w-20 flex-shrink-0 items-center justify-center",
};

/**
 * Cross-cutting typography and metadata classes (not tied to a single cricket composition).
 */
export const broadcastProComponentStylesShared = {
  title: {
    className:
      "font-teko font-normal uppercase tracking-tight leading-none text-center m-0 px-4",
  },

  titleSmall: {
    className:
      "font-teko text-6xl font-normal tracking-tight leading-none text-center m-0 px-4",
  },

  subtitle: {
    className:
      "font-rajdhani text-6xl font-semibold uppercase tracking-normal leading-none text-center m-0 px-4",
  },

  broadcastProHeadlineHero: {
    className:
      "font-teko font-normal uppercase tracking-tight drop-shadow-2xl text-center m-0 w-full max-w-full",
  },

  broadcastProHeadlineSecondary: {
    className:
      "font-rajdhani uppercase tracking-wide font-semibold leading-snug",
  },

  broadcastProHeadlineSection: {
    className:
      "font-teko text-2xl font-normal uppercase tracking-widest leading-none",
  },

  bodyText: {
    className: "text-xl font-normal tracking-normal leading-relaxed",
  },

  playerName: {
    className:
      "font-teko text-3xl font-normal uppercase tracking-tight leading-tight",
  },

  /** Legacy global key — aliases match total for backward compatibility. */
  score: broadcastProScoreMatchTotal,

  broadcastProScoreMatchTotal,
  broadcastProScoreMatchInnings,
  broadcastProScoreMatchYetToBat,
  broadcastProScorePlayerPrimary,
  broadcastProScorePlayerSuffix,
  broadcastProScoreTableRank,
  broadcastProScoreTableStat,
  broadcastProScoreTablePoints,
  broadcastProScoreFeatured,
  broadcastProScoreGrid,
  broadcastProScorePerformances,
  broadcastProScoreCompact,
  broadcastProScoreDivider,
  broadcastProScoreRosterIndex,

  broadcastProVerdictBandHero,
  broadcastProVerdictBandCompact,
  broadcastProVerdictBandAbandoned,
  broadcastProVerdictWinner,
  broadcastProVerdictContext,
  broadcastProVerdictLine,
  broadcastProVerdictStatus,
  broadcastProVerdictFixtureResult,

  broadcastProCrestWellCompact,
  broadcastProCrestWellRow,
  broadcastProCrestWellFixture,
  broadcastProCrestWellGrid,
  broadcastProCrestWellFeatured,
  broadcastProCrestWellRosterHome,
  broadcastProCrestWellRosterAway,

  broadcastProMatchupFixture,
  broadcastProMatchupResultStack,
  broadcastProMatchupResultTeamSeparator,
  broadcastProMatchupRosterSidebar,
  broadcastProMatchupSideFixtureHome,
  broadcastProMatchupSideFixtureAway,
  broadcastProMatchupRoleLabel,
  broadcastProMatchupDividerSlot,
  broadcastProMatchupDividerVs: broadcastProScoreDivider,
  broadcastProMatchupDividerVersus,
  broadcastProMatchupFixtureTeamName,

  broadcastProLadderZoneRankLeader,
  broadcastProLadderZoneRankDefault,

  teamName: {
    className:
      "font-teko text-4xl font-normal uppercase tracking-wide leading-none",
  },

  label: {
    className: "text-lg font-medium tracking-normal leading-snug",
  },

  metadataSmall: {
    className: "text-lg font-normal tracking-wider leading-snug",
  },
  metadataMedium: {
    className: "text-2xl font-semibold tracking-wider leading-snug",
  },
  metadataLarge: {
    className: "text-3xl font-semibold tracking-wide leading-snug",
  },
} satisfies Pick<
  ThemeComponentStyles,
  | "title"
  | "titleSmall"
  | "subtitle"
  | "broadcastProHeadlineHero"
  | "broadcastProHeadlineSecondary"
  | "broadcastProHeadlineSection"
  | "bodyText"
  | "playerName"
  | "score"
  | "broadcastProScoreMatchTotal"
  | "broadcastProScoreMatchInnings"
  | "broadcastProScoreMatchYetToBat"
  | "broadcastProScorePlayerPrimary"
  | "broadcastProScorePlayerSuffix"
  | "broadcastProScoreTableRank"
  | "broadcastProScoreTableStat"
  | "broadcastProScoreTablePoints"
  | "broadcastProScoreFeatured"
  | "broadcastProScoreGrid"
  | "broadcastProScorePerformances"
  | "broadcastProScoreCompact"
  | "broadcastProScoreDivider"
  | "broadcastProScoreRosterIndex"
  | "broadcastProVerdictBandHero"
  | "broadcastProVerdictBandCompact"
  | "broadcastProVerdictBandAbandoned"
  | "broadcastProVerdictWinner"
  | "broadcastProVerdictContext"
  | "broadcastProVerdictLine"
  | "broadcastProVerdictStatus"
  | "broadcastProVerdictFixtureResult"
  | "broadcastProCrestWellCompact"
  | "broadcastProCrestWellRow"
  | "broadcastProCrestWellFixture"
  | "broadcastProCrestWellGrid"
  | "broadcastProCrestWellFeatured"
  | "broadcastProCrestWellRosterHome"
  | "broadcastProCrestWellRosterAway"
  | "broadcastProMatchupFixture"
  | "broadcastProMatchupResultStack"
  | "broadcastProMatchupResultTeamSeparator"
  | "broadcastProMatchupRosterSidebar"
  | "broadcastProMatchupSideFixtureHome"
  | "broadcastProMatchupSideFixtureAway"
  | "broadcastProMatchupRoleLabel"
  | "broadcastProMatchupDividerSlot"
  | "broadcastProMatchupDividerVs"
  | "broadcastProMatchupDividerVersus"
  | "broadcastProMatchupFixtureTeamName"
  | "broadcastProLadderZoneRankLeader"
  | "broadcastProLadderZoneRankDefault"
  | "teamName"
  | "label"
  | "metadataSmall"
  | "metadataMedium"
  | "metadataLarge"
>;

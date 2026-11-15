import React, { useMemo } from "react";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { useVideoDataContext } from "../../../../../core/context/VideoDataContext";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { BroadcastProResultVerdict } from "../../../../../templates/variants/broadcastPro/components/verdict";
import type { Team } from "../../../results/_types/types";
import {
  normalizeScore,
  getFirstInningsDisplay,
} from "../../../results/layout/Sections/TeamsSection/_utils/helpers";
import { computePlayerVisibility } from "../../../results/layout/Sections/PlayerStats/_utils/visibility";
import { buildBroadcastProResultStatItems } from "./formatStatItems";
import {
  buildBroadcastProVerdictModel,
  buildCompactVerdictLine,
} from "./buildBroadcastProVerdictModel";
import { BroadcastProResultMetaStrip } from "./BroadcastProResultMetaStrip";
import { BroadcastProResultTeamRow } from "./BroadcastProResultTeamRow";
import { BroadcastProMatchup } from "../../../../../templates/variants/broadcastPro/components/matchup";
import { BroadcastProFixtureFrame } from "../../../../../templates/variants/broadcastPro/components/fixture";
import { BroadcastProStatMatrixResultGrid } from "../../../../../templates/variants/broadcastPro/components/stat";
import { csClass } from "../componentStyles";
import { resolveBroadcastProGlass } from "../glass";
import {
  buildGradeLabel,
  calculateBroadcastProResultDelays,
} from "./matchContentHelpers";
import { placeBroadcastProClubBowlingOnOpposition } from "./placeBroadcastProClubBowlingOnOpposition";
import { resolveBroadcastProTeamAccentColors } from "./resolveBroadcastProTeamAccentColors";
import type { BroadcastProResultMatchData } from "./types";

const teamForStatItems = (
  team: Team,
  showBatting: boolean,
  showBowling: boolean,
): Team => ({
  ...team,
  battingPerformances: showBatting ? team.battingPerformances : [],
  bowlingPerformances: showBowling ? team.bowlingPerformances : [],
});

export interface BroadcastProResultMatchContentProps {
  match: BroadcastProResultMatchData;
  delay?: number;
  maxStatItems?: number;
  /** Single-result hero layout shows the statement above the match block. */
  statementPosition?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
  /** Hide ground from the meta strip (Result Single). */
  showGround?: boolean;
  /** When false, omits the grade/ground meta strip (Results Lite shows grade once per screen). */
  showMetaStrip?: boolean;
  /** Larger player stat typography for single-result hero layout. */
  playerStatsTier?: "list" | "single";
}

export const BroadcastProResultMatchContent: React.FC<
  BroadcastProResultMatchContentProps
> = ({
  match,
  delay = 0,
  maxStatItems = 3,
  statementPosition = "bottom",
  className = "",
  style,
  showGround = true,
  showMetaStrip = true,
  playerStatsTier = "list",
}) => {
  const { animations } = useAnimationContext();
  const { isAccountClub } = useVideoDataContext();
  const {
    colors,
    selectedPalette,
    componentStyles,
    broadcastProGlassOpacity,
    broadcastProTransparentLayers,
  } = useThemeContext();

  const { baseDelay, statsDelay, headerDelay } =
    calculateBroadcastProResultDelays(delay);
  const primaryAccent = colors?.primary ?? selectedPalette.container.accent;
  const secondaryAccent = colors?.secondary ?? primaryAccent;
  const teamAccents = resolveBroadcastProTeamAccentColors({
    match,
    isAccountClub: isAccountClub ?? false,
    primary: primaryAccent,
    secondary: secondaryAccent,
  });
  const verdict = buildBroadcastProVerdictModel(match);
  const compactLine = buildCompactVerdictLine(match);
  const winnerName = match.resultSummary?.winner?.trim() ?? "";
  const homeIsWinner = winnerName === match.homeTeam.name.trim();
  const awayIsWinner = winnerName === match.awayTeam.name.trim();
  const copyIn = animations.text.main.copyIn;

  const showHeroVerdict =
    statementPosition === "top" && verdict?.kind === "hero";
  const showCompactVerdict =
    statementPosition === "bottom" &&
    verdict?.kind !== "abandoned" &&
    compactLine != null;
  const showAbandonedVerdict = verdict?.kind === "abandoned";

  const metaDelay = showHeroVerdict ? baseDelay + 2 : baseDelay;

  const glass = useMemo(
    () =>
      resolveBroadcastProGlass({
        surfaceBase: selectedPalette.container.background,
        broadcastProGlassOpacity,
        broadcastProTransparentLayers,
      }),
    [
      selectedPalette.container.background,
      broadcastProGlassOpacity,
      broadcastProTransparentLayers,
    ],
  );

  const homeBatted = (match.homeTeam.battingPerformances || []).length > 0;
  const awayBatted = (match.awayTeam.battingPerformances || []).length > 0;
  const accountIsClub = isAccountClub || false;
  const visibility = computePlayerVisibility({
    matchType: match.type,
    matchStatus: match.status,
    homeBatted,
    awayBatted,
    isAccountClub: accountIsClub,
    homeIsClub: match.homeTeam.isClubTeam,
    awayIsClub: match.awayTeam.isClubTeam,
  });
  const statTeams = placeBroadcastProClubBowlingOnOpposition(
    match.homeTeam,
    match.awayTeam,
    accountIsClub,
  );

  const homeStats = buildBroadcastProResultStatItems(
    teamForStatItems(
      statTeams.homeTeam,
      visibility.homeShowBatting,
      visibility.homeShowBowling,
    ),
    maxStatItems,
  );
  const awayStats = buildBroadcastProResultStatItems(
    teamForStatItems(
      statTeams.awayTeam,
      visibility.awayShowBatting,
      visibility.awayShowBowling,
    ),
    maxStatItems,
  );

  const homeFirstInnings = getFirstInningsDisplay(
    match.type,
    match.homeTeam.homeScoresFirstInnings,
  );
  const awayFirstInnings = getFirstInningsDisplay(
    match.type,
    match.awayTeam.awayScoresFirstInnings,
  );

  const matchBlockClass = csClass(
    componentStyles,
    "broadcastProResultsMatchBlock",
  );

  const compactVerdictModel =
    compactLine != null
      ? { kind: "compact" as const, line: compactLine }
      : null;

  return (
    <div
      className={`mx-6 flex h-full w-auto flex-col overflow-hidden md:mx-8 ${className}`.trim()}
      style={style}
    >
      <BroadcastProFixtureFrame
        accentColor={primaryAccent}
        glass={glass}
        className="flex h-full min-h-0 flex-1 flex-col justify-start gap-2 overflow-hidden"
      >
        <div className="flex w-full shrink-0 flex-col gap-2">
          {showHeroVerdict && verdict?.kind === "hero" && (
            <BroadcastProResultVerdict
              model={verdict}
              tier="hero"
              accentColor={primaryAccent}
              delay={baseDelay}
              glass={glass}
              animation={copyIn}
              connection="attached"
            />
          )}

          {showMetaStrip ? (
            <div style={{ borderBottom: glass.border }}>
              <BroadcastProResultMetaStrip
                gradeLabel={buildGradeLabel(match)}
                ground={match.ground}
                delay={metaDelay}
                showGround={showGround}
                connection="attached"
              />
            </div>
          ) : null}
        </div>

        <BroadcastProMatchup
          tier="result"
          home={{
            teamName: match.homeTeam.name,
            logo: match.teamHomeLogo ?? null,
          }}
          away={{
            teamName: match.awayTeam.name,
            logo: match.teamAwayLogo ?? null,
          }}
          glass={glass}
          className={`${matchBlockClass} min-h-0 !gap-2`}
          renderResultBlock={(side) => {
            if (side === "home") {
              return (
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
                  <BroadcastProResultTeamRow
                    teamName={match.homeTeam.name}
                    score={normalizeScore(match.homeTeam.score)}
                    logo={match.teamHomeLogo}
                    firstInnings={
                      homeFirstInnings.show ? homeFirstInnings.value : null
                    }
                    accentColor={teamAccents.home}
                    delay={metaDelay}
                    matchType={match.type}
                    glass={glass}
                    connection="attached"
                    scoreEmphasis={homeIsWinner ? "winner" : "standard"}
                    crestSize={
                      playerStatsTier === "single" ? "hero" : "standard"
                    }
                  />
                  <BroadcastProStatMatrixResultGrid
                    items={homeStats}
                    delay={statsDelay}
                    accentColor={teamAccents.home}
                    glass={glass}
                    tier={playerStatsTier}
                    connection="attached"
                    className="min-h-0 min-w-0 flex-1 shrink overflow-hidden"
                  />
                </div>
              );
            }
            return (
              <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
                <BroadcastProResultTeamRow
                  teamName={match.awayTeam.name}
                  score={normalizeScore(match.awayTeam.score)}
                  logo={match.teamAwayLogo}
                  firstInnings={
                    awayFirstInnings.show ? awayFirstInnings.value : null
                  }
                  accentColor={teamAccents.away}
                  delay={statsDelay + 4}
                  matchType={match.type}
                  glass={glass}
                  connection="attached"
                  scoreEmphasis={awayIsWinner ? "winner" : "standard"}
                  crestSize={playerStatsTier === "single" ? "hero" : "standard"}
                />
                <BroadcastProStatMatrixResultGrid
                  items={awayStats}
                  delay={statsDelay + 8}
                  accentColor={teamAccents.away}
                  glass={glass}
                  tier={playerStatsTier}
                  connection="attached"
                  className="min-h-0 min-w-0 flex-1 shrink overflow-hidden"
                />
              </div>
            );
          }}
        />

        {showAbandonedVerdict && verdict?.kind === "abandoned" && (
          <BroadcastProResultVerdict
            model={verdict}
            tier="abandoned"
            accentColor={primaryAccent}
            delay={headerDelay}
            glass={glass}
            animation={copyIn}
            connection="attached"
            className="shrink-0"
          />
        )}

        {showCompactVerdict && compactVerdictModel && (
          <BroadcastProResultVerdict
            model={compactVerdictModel}
            tier="compact"
            accentColor={primaryAccent}
            delay={headerDelay + 2}
            glass={glass}
            animation={copyIn}
            connection="attached"
            className="shrink-0"
          />
        )}
      </BroadcastProFixtureFrame>
    </div>
  );
};

import React from "react";
import MatchHeader from "../Sections/MatchHeader/MatchHeader";
import { ScoreOverNameWithLogo } from "../Sections/TeamsSection/index";
import { ResultStatementShort } from "../Sections/ResultStatement/index";
import MatchStatus from "../Sections/MatchStatus/MatchStatus";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import PlayerStatsClubOnlyBasic from "../Sections/PlayerStats/PlayerStats-clubOnly-Basic";
import { MatchCardProps } from "./_types/MatchCardProps";
import {
  calculateSectionHeights,
  calculateDelays,
} from "./_utils/calculations";
import { BasicResultsCardShell } from "./BasicResultsCardShell";
import { formatResultHeadline } from "../../../utils/matchResultCopy";

const MatchCardBasicClubOnly: React.FC<MatchCardProps> = ({
  match,
  rowHeight,
  delay,
}) => {
  const { selectedPalette } = useThemeContext();

  // Calculate section heights
  const { teamsHeight, statsHeight, headerHeight } =
    calculateSectionHeights(rowHeight);

  // Calculate delays
  const { baseDelay, statsDelay, headerDelay } = calculateDelays(delay);

  return (
    <BasicResultsCardShell>
      <ScoreOverNameWithLogo
        type={match.type}
        homeTeam={match.homeTeam}
        awayTeam={match.awayTeam}
        homeTeamLogo={match.teamHomeLogo}
        awayTeamLogo={match.teamAwayLogo}
        delay={baseDelay}
        outerContainer={{
          height: teamsHeight,
          background: "transparent",
        }}
      />

      {match.status === "Abandoned" && (
        <MatchStatus
          status={`${match.status}`}
          result={match.result}
          delay={headerDelay}
          outerContainer={{
            background: selectedPalette.container.backgroundTransparent.high,
            height: headerHeight,
          }}
        />
      )}

      {formatResultHeadline(match) ? (
        <ResultStatementShort
          resultShort={formatResultHeadline(match)}
          delay={headerDelay}
          outerContainer={{
            height: headerHeight,
          }}
        />
      ) : null}

      {/* Section 2: Player statistics */}
      <PlayerStatsClubOnlyBasic
        match={match}
        height={statsHeight}
        delay={statsDelay}
        maxPlayersPerStat={3}
        matchType={match.type}
        matchStatus={match.status}
      />

      {/* Section 3: Match info footer */}
      <MatchHeader
        type={match.type}
        round={match.round}
        ground={match.ground}
        height={headerHeight}
        delay={headerDelay}
        backgroundColor={selectedPalette.container.backgroundTransparent.subtle}
        className="mx-2 mb-2 mt-2 rounded-lg"
        CopyVariant="onContainerCopy"
      />
    </BasicResultsCardShell>
  );
};

export default MatchCardBasicClubOnly;

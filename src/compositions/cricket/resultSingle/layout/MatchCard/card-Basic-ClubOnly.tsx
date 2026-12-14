import React from "react";
import { ScoreOverNameWithLogo } from "../Sections/TeamsSection/index";
import {
  ResultStatementShort,
  ResultStatementText,
} from "../Sections/ResultStatement/index";
import { MatchStatus } from "../Sections/MatchStatus/index";
import { PlayerStatsClubOnlyBasic } from "../Sections/PlayerStats/index";
import { MatchCardProps } from "./_types/MatchCardProps";
import { BasicResultSingleCardShell } from "./BasicResultSingleCardShell";
import { formatResultHeadline } from "../../../utils/matchResultCopy";
import {
  getBasicResultSingleBottomMeta,
  getBasicResultSingleTopMeta,
} from "./_utils/basicMetaLabels";

const MatchCardClubOnlyBasic: React.FC<MatchCardProps> = ({ match }) => {
  const baseDelay = 0;
  const statsDelay = baseDelay + 4;
  const resultDelay = statsDelay + 5;

  const { resultShort, resultSummary } = match;

  return (
    <BasicResultSingleCardShell
      topMeta={getBasicResultSingleTopMeta(match)}
      bottomMeta={getBasicResultSingleBottomMeta(match)}
      delay={baseDelay}
    >
      <ScoreOverNameWithLogo
        type={match.type}
        homeTeam={match.homeTeam}
        awayTeam={match.awayTeam}
        homeTeamLogo={match.teamHomeLogo}
        awayTeamLogo={match.teamAwayLogo}
        delay={baseDelay}
        outerContainer={{ background: "transparent" }}
      />

      <PlayerStatsClubOnlyBasic
        match={match}
        delay={statsDelay}
        maxPlayersPerStat={5}
        matchType={match.type}
        matchStatus={match.status}
      />

      {resultSummary ? (
        <ResultStatementText
          resultSummary={resultSummary}
          delay={resultDelay}
          outerContainer={{ background: "transparent" }}
        />
      ) : null}

      {formatResultHeadline(match) && !resultSummary ? (
        <ResultStatementShort
          resultShort={formatResultHeadline(match)}
          delay={resultDelay}
          outerContainer={{ background: "transparent" }}
        />
      ) : null}

      {!resultSummary && !resultShort ? (
        <MatchStatus
          status={match.status}
          result={match.result}
          delay={resultDelay}
          outerContainer={{ background: "transparent" }}
          copyVariant="onContainerCopy"
        />
      ) : null}
    </BasicResultSingleCardShell>
  );
};

export default MatchCardClubOnlyBasic;

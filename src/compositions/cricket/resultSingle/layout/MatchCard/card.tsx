import React from "react";
import PlayerStats from "../Sections/PlayerStats/index";
import { MatchStatus } from "../Sections/MatchStatus/index";
import { LogoWithScoreOverName } from "../Sections/TeamsSection/components/LogoWithScoreOverName";
import { MatchCardProps } from "./_types/MatchCardProps";
import { BasicResultSingleCardShell } from "./BasicResultSingleCardShell";
import {
  getBasicResultSingleBottomMeta,
  getBasicResultSingleTopMeta,
} from "./_utils/basicMetaLabels";

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const baseDelay = 0;
  const teamsSectionDelay = baseDelay;
  const statsDelay = teamsSectionDelay + 5;
  const statusDelay = statsDelay + 5;

  return (
    <BasicResultSingleCardShell
      topMeta={getBasicResultSingleTopMeta(match)}
      bottomMeta={getBasicResultSingleBottomMeta(match)}
      delay={baseDelay}
    >
      <LogoWithScoreOverName
        type={match.type}
        homeTeam={match.homeTeam}
        awayTeam={match.awayTeam}
        homeTeamLogo={match.teamHomeLogo}
        awayTeamLogo={match.teamAwayLogo}
        delay={teamsSectionDelay}
        backgroundColor="transparent"
      />

      <PlayerStats
        homeTeam={match.homeTeam}
        awayTeam={match.awayTeam}
        delay={statsDelay}
        maxPlayersPerStat={3}
        matchType={match.type}
        matchStatus={match.status}
      />

      <MatchStatus
        status={match.status}
        result={match.result}
        delay={statusDelay}
        outerContainer={{ background: "transparent" }}
        copyVariant="onContainerCopy"
      />
    </BasicResultSingleCardShell>
  );
};

export default MatchCard;

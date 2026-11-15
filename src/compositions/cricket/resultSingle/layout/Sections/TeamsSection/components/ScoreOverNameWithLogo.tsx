import React from "react";
import { useAnimationContext } from "../../../../../../../core/context/AnimationContext";

import { TeamLogo } from "../../../../../utils/primitives/TeamLogo";
import { StaticResultTeamName } from "./StaticResultTeamName";
import { TeamsSectionProps } from "../_types/TeamsSectionProps";
import { resolveTeamMatchScore } from "../../../../../utils/teamMatchScore";
import { TeamScoreStack } from "../../../../../utils/TeamScoreStack";

export const ScoreOverNameWithLogo: React.FC<TeamsSectionProps> = ({
  type,
  homeTeam,
  awayTeam,
  homeTeamLogo,
  awayTeamLogo,
  delay,
  outerContainer,
}) => {
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.main;

  const logoSize = `w-[110px] h-[110px]`;

  const homeScores = resolveTeamMatchScore(
    type,
    homeTeam.score,
    homeTeam.homeScoresFirstInnings,
  );
  const awayScores = resolveTeamMatchScore(
    type,
    awayTeam.score,
    awayTeam.awayScoresFirstInnings,
  );

  return (
    <div
      className="flex w-full min-w-0 items-center justify-between overflow-hidden px-2 py-2"
      style={outerContainer}
    >
      <div className="flex w-full justify-between items-center space-x-8">
        <div className="flex-1 flex flex-col items-start space-y-4">
          <div className="flex flex-row items-center space-x-8 justify-start">
            <TeamScoreStack
              scores={homeScores}
              delay={delay}
              align="start"
              textAnimations={TextAnimations}
              variant="onContainerCopy"
            />
            <div className={logoSize}>
              <TeamLogo
                logo={homeTeamLogo || null}
                teamName={homeTeam.name}
                delay={delay + 5}
                animate={false}
              />
            </div>
          </div>
          <StaticResultTeamName
            value={homeTeam.name.toUpperCase()}
            className="text-left"
            variant="onContainerCopy"
          />
        </div>

        <div className="flex-1 flex flex-col items-end space-y-4">
          <div className="flex flex-row items-center space-x-8 justify-end">
            <TeamScoreStack
              scores={awayScores}
              delay={delay}
              align="end"
              textAnimations={TextAnimations}
              variant="onContainerCopy"
            />
            <div className={logoSize}>
              <TeamLogo
                logo={awayTeamLogo || null}
                teamName={awayTeam.name}
                delay={delay + 10}
                animate={false}
              />
            </div>
          </div>
          <StaticResultTeamName
            value={awayTeam.name.toUpperCase()}
            className="text-right"
            variant="onContainerCopy"
          />
        </div>
      </div>
    </div>
  );
};

export default ScoreOverNameWithLogo;

import React from "react";
import { useThemeContext } from "../../../../../../../core/context/ThemeContext";
import { useAnimationContext } from "../../../../../../../core/context/AnimationContext";
import { TeamsSectionProps } from "../_types/TeamsSectionProps";
import TeamLogo from "../../../../../utils/primitives/TeamLogo";
import { StaticResultTeamName } from "./StaticResultTeamName";
import { ResultSyntax } from "../../../../../utils/primitives/ResultSyntax";
import { normalizeOvers } from "../_utils/helpers";
import { resolveTeamMatchScore } from "../../../../../utils/teamMatchScore";
import { TeamScoreStack } from "../../../../../utils/TeamScoreStack";

export const LogoWithScoreOverName: React.FC<TeamsSectionProps> = ({
  type,
  homeTeam,
  awayTeam,
  homeTeamLogo,
  awayTeamLogo,
  height,
  delay,
  backgroundColor: userBackgroundColor,
}) => {
  const { selectedPalette } = useThemeContext();
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.main;

  const backgroundColor =
    userBackgroundColor ?? selectedPalette.container.backgroundTransparent.high;
  const logoSize = `w-[120px] h-[120px]`;

  const homeOvers = normalizeOvers(homeTeam.overs);
  const awayOvers = normalizeOvers(awayTeam.overs);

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
      style={{
        background: backgroundColor,
        ...(height != null ? { height: `${height}px` } : {}),
      }}
    >
      <div className="grid w-full min-w-0 grid-cols-5 items-center justify-center gap-4">
        <div className="flex flex-col items-center space-y-3 col-span-2">
          <div className="flex flex-row items-end justify-center">
            <TeamScoreStack
              scores={homeScores}
              delay={delay}
              align="end"
              textAnimations={TextAnimations}
              variant="onContainerCopy"
            />
            {homeOvers ? (
              <ResultSyntax
                value={`${homeOvers}`}
                animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
                variant="onContainerCopy"
              />
            ) : null}
          </div>
          <StaticResultTeamName
            value={homeTeam.name.toUpperCase()}
            className="text-center"
            variant="onContainerCopy"
          />
          <div
            className={`${logoSize} flex justify-center items-center overflow-hidden`}
          >
            <TeamLogo
              logo={homeTeamLogo || null}
              teamName={homeTeam.name}
              delay={delay + 3}
              animate={false}
            />
          </div>
        </div>

        <div className="flex flex-col items-center px-4 col-span-1">
          <StaticResultTeamName
            value="VS"
            className="text-center"
            variant="onContainerCopy"
          />
        </div>

        <div className="flex flex-col items-center space-y-3 col-span-2">
          <div className="flex flex-row items-end justify-center">
            <TeamScoreStack
              scores={awayScores}
              delay={delay}
              align="end"
              textAnimations={TextAnimations}
              variant="onContainerCopy"
            />
            {awayOvers ? (
              <ResultSyntax
                value={`${awayOvers}`}
                animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
                variant="onContainerCopy"
              />
            ) : null}
          </div>
          <StaticResultTeamName
            value={awayTeam.name.toUpperCase()}
            className="text-center"
            variant="onContainerCopy"
          />
          <div
            className={`${logoSize} flex justify-center items-center overflow-hidden`}
          >
            <TeamLogo
              logo={awayTeamLogo || null}
              teamName={awayTeam.name}
              delay={delay + 5}
              animate={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoWithScoreOverName;

import React from "react";
import { TeamLogo as PerformanceTeamLogoType } from "../_types/types";
import { TeamLogo } from "../../utils/primitives/TeamLogo";

import { useAnimationContext } from "../../../../core/context/AnimationContext";
import { Top5PlayerName } from "../../utils/primitives/Top5PlayerName";
import { Top5PlayerTeam } from "../../utils/primitives/Top5PlayerTeam";
import { Top5PlayerScore } from "../../utils/primitives/Top5PlayerScore";
import { Top5PlayerScoreSuffix } from "../../utils/primitives/Top5PlayerScoreSuffix";
import { useThemeContext } from "../../../../core/context/ThemeContext";
import { PerformanceRowLayoutPropsWithRestrictions } from "./_types/PerformanceRowLayoutProps";
import {
  truncateText,
  getScoreValues,
  formatPlayerName,
} from "./_utils/helpers";

// --- Layout: Standard Performance Row (Basic; aligned with Top 5 StandardPlayerRow) ---
export const StandardPerformanceRow: React.FC<
  PerformanceRowLayoutPropsWithRestrictions
> = ({ performance, index, rowHeight, delay, restrictions }) => {
  const { animations } = useAnimationContext();
  const { selectedPalette } = useThemeContext();

  const largeTextAnimation = animations.text.main.copyIn;
  const smallTextAnimation = animations.text.main.copyIn;

  const logoSize = Math.min(72, Math.max(24, rowHeight - 32));
  const logoColumnWidth = logoSize + 24;
  const compactRow = rowHeight < 96;

  const isTopPerformance = index === 0;
  const bgColor = isTopPerformance
    ? selectedPalette.container.backgroundTransparent.high
    : selectedPalette.container.backgroundTransparent.medium;

  const logoBg = isTopPerformance
    ? selectedPalette.container.transparentSecondary
    : selectedPalette.container.backgroundTransparent.strong;

  const playerName = formatPlayerName(performance.name);
  const teamName = truncateText(
    performance.playedFor,
    restrictions.teamLength,
  ).toUpperCase();

  const { mainValue, suffix } = getScoreValues(performance);

  return (
    <div
      className="flex max-h-full shrink-0 items-stretch overflow-hidden rounded-lg"
      style={{
        height: `${rowHeight}px`,
        minHeight: `${rowHeight}px`,
        maxHeight: `${rowHeight}px`,
        width: "100%",
      }}
    >
      <div
        className="flex shrink-0 items-center justify-center px-1 py-0"
        style={{
          width: `${logoColumnWidth}px`,
          background: logoBg,
        }}
      >
        <div
          className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10 p-1"
          style={{ width: logoSize, height: logoSize }}
        >
          <TeamLogo
            logo={performance.teamLogo as PerformanceTeamLogoType}
            teamName={performance.playedFor}
            delay={delay}
            size={logoSize}
            fit="cover"
            imgStyle={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        </div>
      </div>

      <div
        className="flex flex-grow items-center justify-between px-4 py-0"
        style={{
          background: bgColor,
        }}
      >
        <div className="flex flex-col justify-center gap-0 py-0">
          <Top5PlayerName
            value={playerName}
            animation={{ ...largeTextAnimation, delay: delay + 2 }}
            className={compactRow ? "text-3xl leading-none" : "leading-none"}
          />
          <Top5PlayerTeam
            value={teamName}
            animation={{ ...smallTextAnimation, delay: delay + 4 }}
            className={compactRow ? "text-lg leading-none" : "leading-none"}
          />
        </div>

        <div className="flex items-center justify-end whitespace-nowrap py-0 leading-none">
          <Top5PlayerScore
            value={mainValue}
            animation={{ ...largeTextAnimation, delay: delay + 6 }}
            className={compactRow ? "text-4xl leading-none mr-2" : ""}
          />
          {suffix && (
            <Top5PlayerScoreSuffix
              value={suffix}
              animation={{ ...smallTextAnimation, delay: delay + 7 }}
              className={compactRow ? "text-lg leading-none" : ""}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StandardPerformanceRow;

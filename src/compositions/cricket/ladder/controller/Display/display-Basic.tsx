import React from "react";
import {
  LadderGradeFooterBasic,
  LadderStatsHeaderBasic,
} from "../../modules/TableHeader/header-Basic";
import StandardRow from "../TeamRows/StandardRow";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { SponsorFooter } from "../../../sponsorFooter";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { LadderDisplayProps } from "./_types/LadderDisplayProps";
import { calculateRowDimensions } from "./_utils/calculations";

/** Grade band below ladder rows (matches Basic upcoming bottom team-name strip) */
const BASIC_LADDER_GRADE_FOOTER_PX = 52;

export const LadderDisplayBasic: React.FC<LadderDisplayProps> = ({
  ladder,
}) => {
  const { selectedPalette, layout } = useThemeContext();
  const { League, gradeName, bias, assignSponsors, primaryForScreen } = ladder;
  const { heights } = layout;
  const { animations } = useAnimationContext();
  const parentAnimation = animations.container.main.parent;
  const itemAnimation = animations.container.main.itemContainer;

  const { headerHeight: statsHeaderHeight, rowHeight } = calculateRowDimensions(
    heights.asset - BASIC_LADDER_GRADE_FOOTER_PX,
    League.length,
  );

  return (
    <div className="flex h-full w-full flex-col p-0">
      <AnimatedContainer
        type="full"
        className="mx-8 flex min-h-0 flex-1 flex-col overflow-hidden"
        backgroundColor="none"
        animation={parentAnimation.containerIn}
        animationDelay={0}
        exitAnimation={parentAnimation.containerOut}
      >
        <AnimatedContainer
          type="full"
          className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg"
          backgroundColor="none"
          animation={itemAnimation.containerIn}
          exitAnimation={itemAnimation.containerOut}
        >
          <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-lg">
            <LadderStatsHeaderBasic
              headerHeight={statsHeaderHeight}
              delay={0}
            />

            <AnimatedContainer
              type="full"
              className="flex min-h-0 flex-1 flex-col overflow-hidden p-2"
              backgroundColor="none"
              style={{
                background: selectedPalette.container.backgroundTransparent.low,
              }}
              animation={itemAnimation.containerIn}
              animationDelay={0}
            >
              <div className="min-h-0 flex-1 overflow-hidden">
                {League.map((team, index) => (
                  <StandardRow
                    key={team.position}
                    team={team}
                    index={index}
                    totalTeams={League.length}
                    isBiasTeam={team.teamName === bias}
                    LadderRowHeight={rowHeight}
                  />
                ))}
              </div>
            </AnimatedContainer>

            <LadderGradeFooterBasic title={gradeName} delay={0} />
          </div>
        </AnimatedContainer>
      </AnimatedContainer>

      <div
        className="w-full shrink-0 overflow-hidden"
        style={{
          height: `${heights.footer}px`,
          maxHeight: `${heights.footer}px`,
        }}
      >
        <SponsorFooter
          assignSponsors={assignSponsors}
          primaryForScreen={primaryForScreen}
        />
      </div>
    </div>
  );
};

export default LadderDisplayBasic;

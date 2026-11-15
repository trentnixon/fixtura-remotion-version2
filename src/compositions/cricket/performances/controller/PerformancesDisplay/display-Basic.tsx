import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import PerformanceRowBasic from "../PlayerRow/row-Basic";
import { getItemsForScreen } from "../../utils/screenCalculator";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { PerformancesDisplayProps } from "./_types/PerformancesDisplayProps";
import { BasicStrongBand } from "../../../utils/basic/BasicStrongBands";
import { calculateBasicListRowHeight } from "../../../utils/basic/calculateBasicListRowHeight";

const PerformancesDisplayBasic: React.FC<PerformancesDisplayProps> = ({
  performances,
  itemsPerScreen,
  screenIndex,
  title = "",
  footerLabel = "",
}) => {
  const { selectedPalette, layout } = useThemeContext();
  const { animations } = useAnimationContext();
  const parentAnimation = animations.container.main.parent;
  const itemAnimation = animations.container.main.itemContainer;

  const displayedPerformances = getItemsForScreen(
    performances,
    screenIndex,
    itemsPerScreen,
  );

  const rowHeight = calculateBasicListRowHeight(
    layout.heights.asset,
    displayedPerformances.length,
  );

  return (
    <div className="flex h-full w-full flex-col p-0">
      <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">
        <AnimatedContainer
          type="full"
          className="mx-8 flex w-full flex-col items-stretch overflow-visible"
          backgroundColor="none"
          animation={parentAnimation.containerIn}
          animationDelay={0}
          exitAnimation={parentAnimation.containerOut}
        >
          <AnimatedContainer
            type="full"
            className="flex w-full shrink-0 flex-col overflow-hidden rounded-lg"
            backgroundColor="none"
            animation={itemAnimation.containerIn}
            exitAnimation={itemAnimation.containerOut}
          >
            <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-lg">
              <BasicStrongBand label={title} radius="top" delay={0} />

              <AnimatedContainer
                type="full"
                className="flex w-full shrink-0 flex-col p-2"
                backgroundColor="none"
                style={{
                  background:
                    selectedPalette.container.backgroundTransparent.low,
                }}
                animation={itemAnimation.containerIn}
                animationDelay={0}
              >
                <div className="flex w-full shrink-0 flex-col gap-4">
                  {displayedPerformances.map((performance, index) => (
                    <PerformanceRowBasic
                      key={`${performance.name}-${screenIndex}-${index}`}
                      performance={performance}
                      index={index}
                      rowHeight={rowHeight}
                    />
                  ))}
                </div>
              </AnimatedContainer>

              <BasicStrongBand label={footerLabel} radius="bottom" delay={0} />
            </div>
          </AnimatedContainer>
        </AnimatedContainer>
      </div>
    </div>
  );
};

export default PerformancesDisplayBasic;

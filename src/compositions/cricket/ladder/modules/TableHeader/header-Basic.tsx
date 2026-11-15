import React from "react";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { AnimatedText } from "../../../../../components/typography/AnimatedText";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { MetadataSmall } from "../../../utils/primitives/metadataSmall";

const statColumnLabels = ["P", "W", "L", "B"] as const;

/** Top strong strip — P / W / L / B / PTS (aligns with ladder rows) */
export const LadderStatsHeaderBasic: React.FC<{
  headerHeight: number;
  delay?: number;
}> = ({ headerHeight, delay = 0 }) => {
  const { selectedPalette, fontClasses } = useThemeContext();
  const { animations } = useAnimationContext();
  const ContainerAnimations = animations.container;

  return (
    <AnimatedContainer
      type="full"
      className="w-full flex items-center py-3 px-2"
      backgroundColor="none"
      style={{
        minHeight: `${headerHeight}px`,
        background: selectedPalette.container.backgroundTransparent.strong,
        borderRadius: "10px 10px 0 0",
      }}
      animation={ContainerAnimations.main.itemContainer.containerIn}
      animationDelay={delay}
    >
      <div className="mr-3 px-1" style={{ width: "70%" }} />

      <div className="flex flex-1 items-center justify-evenly">
        {statColumnLabels.map((label) => (
          <div
            key={label}
            className="flex h-full w-10 items-center justify-center whitespace-nowrap"
          >
            <AnimatedText
              type="ladderGradeLabel"
              variant="onContainerCopy"
              fontFamily={fontClasses.copy?.family}
              letterAnimation="none"
              className="text-center leading-none"
            >
              {label}
            </AnimatedText>
          </div>
        ))}
        <div className="flex h-full w-16 items-center justify-center whitespace-nowrap rounded-md bg-gray-700/50">
          <AnimatedText
            type="ladderGradeLabel"
            variant="onContainerCopy"
            fontFamily={fontClasses.copy?.family}
            letterAnimation="none"
            className="text-center leading-none"
          >
            PTS
          </AnimatedText>
        </div>
      </div>
    </AnimatedContainer>
  );
};

/** Bottom strong strip — grade / competition name (Basic upcoming away-team band) */
export const LadderGradeFooterBasic: React.FC<{
  title: string;
  delay?: number;
}> = ({ title, delay = 0 }) => {
  const { selectedPalette } = useThemeContext();
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.main;
  const ContainerAnimations = animations.container;

  return (
    <AnimatedContainer
      type="full"
      className="w-full p-3 flex items-center justify-center text-center"
      backgroundColor="none"
      style={{
        background: selectedPalette.container.backgroundTransparent.strong,
        textAlign: "center",
        borderRadius: "0 0 10px 10px",
      }}
      animation={ContainerAnimations.main.itemContainer.containerIn}
      animationDelay={delay}
    >
      <MetadataSmall
        value={title}
        animation={{ ...TextAnimations.copyIn, delay }}
        className="text-center"
        variant="onContainerCopy"
      />
    </AnimatedContainer>
  );
};

export default LadderStatsHeaderBasic;

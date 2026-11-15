import React from "react";
import { AnimatedContainer } from "../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../core/context/AnimationContext";
import { useThemeContext } from "../../../../core/context/ThemeContext";
import {
  AnimatedText,
  ColorVariant,
} from "../../../../components/typography/AnimatedText";

type BasicDualMetaBandProps = {
  values: [string, string];
  bandRadius?: "top" | "bottom";
  variant?: ColorVariant;
  delay?: number;
};

const bandBorderRadius = (bandRadius: BasicDualMetaBandProps["bandRadius"]) => {
  if (bandRadius === "top") {
    return "10px 10px 0 0";
  }
  if (bandRadius === "bottom") {
    return "0 0 10px 10px";
  }
  return undefined;
};

/** Top / bottom metadata strip for Basic result-style cards (roster, result single). */
export const BasicDualMetaBand: React.FC<BasicDualMetaBandProps> = ({
  values,
  bandRadius,
  variant = "onContainerCopy",
  delay = 0,
}) => {
  const { selectedPalette } = useThemeContext();
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.main;

  return (
    <AnimatedContainer
      type="full"
      className="flex w-full items-center justify-between p-3"
      backgroundColor="none"
      style={{
        background: selectedPalette.container.backgroundTransparent.subtle,
        borderRadius: bandBorderRadius(bandRadius),
      }}
      animation={animations.container.main.itemContainer.containerIn}
      animationDelay={delay}
    >
      <AnimatedText
        type="metadataSmall"
        animation={{ ...TextAnimations.copyIn, delay }}
        className="text-md"
        variant={variant}
      >
        {values[0]}
      </AnimatedText>
      <AnimatedText
        type="metadataSmall"
        animation={{ ...TextAnimations.copyIn, delay }}
        className="text-md text-right"
        variant={variant}
      >
        {values[1]}
      </AnimatedText>
    </AnimatedContainer>
  );
};

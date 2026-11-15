import React from "react";
import { AnimatedContainer } from "../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../core/context/AnimationContext";
import { useThemeContext } from "../../../../core/context/ThemeContext";
import { MetadataSmall } from "../primitives/metadataSmall";

type BasicStrongBandProps = {
  label: string;
  delay?: number;
  radius: "top" | "bottom";
};

/** Strong strip — Basic upcoming / ladder / top5 / performances */
export const BasicStrongBand: React.FC<BasicStrongBandProps> = ({
  label,
  delay = 0,
  radius,
}) => {
  const { selectedPalette } = useThemeContext();
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.main;
  const ContainerAnimations = animations.container;

  const borderRadius = radius === "top" ? "10px 10px 0 0" : "0 0 10px 10px";

  if (!label.trim()) {
    return null;
  }

  return (
    <AnimatedContainer
      type="full"
      className="flex w-full items-center justify-center p-3 text-center"
      backgroundColor="none"
      style={{
        background: selectedPalette.container.backgroundTransparent.strong,
        borderRadius,
        textAlign: "center",
      }}
      animation={ContainerAnimations.main.itemContainer.containerIn}
      animationDelay={delay}
    >
      <MetadataSmall
        value={label}
        animation={{ ...TextAnimations.copyIn, delay }}
        className="text-center"
        variant="onContainerCopy"
      />
    </AnimatedContainer>
  );
};

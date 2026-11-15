import React from "react";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { BasicDualMetaBand } from "../../../utils/basic/BasicDualMetaBand";

type BasicResultSingleCardShellProps = {
  topMeta: [string, string];
  bottomMeta: [string, string];
  delay?: number;
  children: React.ReactNode;
};

export const BasicResultSingleCardShell: React.FC<
  BasicResultSingleCardShellProps
> = ({ topMeta, bottomMeta, delay = 0, children }) => {
  const { selectedPalette } = useThemeContext();
  const { animations } = useAnimationContext();
  const itemAnimation = animations.container.main.itemContainer;

  return (
    <div className="w-full min-w-0 shrink-0 overflow-hidden rounded-lg">
      <BasicDualMetaBand bandRadius="top" values={topMeta} delay={delay} />
      <AnimatedContainer
        type="full"
        className="flex w-full min-w-0 shrink-0 flex-col gap-4 overflow-hidden px-2 py-6"
        backgroundColor="none"
        style={{
          background: selectedPalette.container.backgroundTransparent.strong,
        }}
        animation={itemAnimation.containerIn}
        animationDelay={delay}
      >
        {children}
      </AnimatedContainer>
      <BasicDualMetaBand
        bandRadius="bottom"
        values={bottomMeta}
        delay={delay}
      />
    </div>
  );
};

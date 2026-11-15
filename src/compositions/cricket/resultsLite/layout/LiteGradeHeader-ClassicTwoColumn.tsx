import React from "react";
import type { ColorVariant } from "../../../../components/typography/AnimatedText";
import { useAnimationContext } from "../../../../core/context/AnimationContext";
import { ResultMetaData } from "../../utils/primitives/ResultMetaData";

/** Grade on open background — non-container title (alt modes invert with header). */
const NON_CONTAINER_TITLE: ColorVariant = "onContainerTitle";

/** Grade on page background, right-aligned for the narrow main pane. */
export const LiteGradeHeaderClassicTwoColumn: React.FC<{
  gradeName: string;
  delay?: number;
}> = ({ gradeName, delay = 0 }) => {
  const { animations } = useAnimationContext();
  const copyIn = animations.text.main.copyIn;

  return (
    <div className="w-full shrink-0 pb-3">
      <ResultMetaData
        value={gradeName.toUpperCase()}
        animation={{ ...copyIn, delay: delay + 1 }}
        className="text-right w-full"
        variant={NON_CONTAINER_TITLE}
      />
    </div>
  );
};

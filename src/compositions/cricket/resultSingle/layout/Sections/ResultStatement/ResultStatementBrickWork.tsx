import React from "react";
import { useAnimationContext } from "../../../../../../core/context/AnimationContext";
import { useThemeContext } from "../../../../../../core/context/ThemeContext";
import { ResultMetaData } from "../../../../utils/primitives/ResultMetaData";
import { ResultStatementShort } from "./ResultStatementShort";
import { swapResultWord } from "./_utils/helpers";
import { ResultStatementBrickWorkProps } from "./_types/ResultStatementProps";
import {
  formatResultHeadline,
  isMatchAbandoned,
  resolvePrimaryResultText,
} from "../../../../utils/matchResultCopy";

export const ResultStatementBrickWork: React.FC<
  ResultStatementBrickWorkProps
> = ({ result, resultShort, resultSummary, status, height, delay }) => {
  const { animations } = useAnimationContext();
  const { selectedPalette, layout } = useThemeContext();
  const TextAnimations = animations.text.main;

  // Get background color from theme (matching stats section)
  const backgroundColor =
    selectedPalette.container.backgroundTransparent.medium;

  const abandonedHeadline = formatResultHeadline({
    result,
    resultShort,
    status,
  });
  if (
    isMatchAbandoned(status) &&
    resolvePrimaryResultText(result, resultShort) &&
    abandonedHeadline
  ) {
    return (
      <div
        className={`w-full flex justify-center items-center mb-4 rounded-none ${layout.borderRadius.container}`}
        style={{
          backgroundColor: backgroundColor,
          height: `${height}px`,
        }}
      >
        <ResultStatementShort
          resultShort={abandonedHeadline}
          delay={delay}
          outerContainer={{
            height: height,
          }}
        />
      </div>
    );
  }

  // Priority: resultSummary > resultShort
  if (resultSummary) {
    return (
      <div
        className={`w-full flex flex-col items-center px-16 py-4 my-4 justify-center gap-2 rounded-none ${layout.borderRadius.container}`}
        style={{
          backgroundColor: backgroundColor,
        }}
      >
        {/* Home Team */}
        <ResultMetaData
          value={resultSummary.homeTeam}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopy"
          className="text-center text-3xl font-normal tracking-wider"
          letterAnimation="word"
        />

        {/* Result Word */}
        <ResultMetaData
          value={swapResultWord(resultSummary.resultWord).toUpperCase()}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopy"
          className="text-center text-5xl font-semibold tracking-wider"
          letterAnimation="word"
        />

        {/* Away Team */}
        <ResultMetaData
          value={resultSummary.awayTeam}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopy"
          className="text-center text-3xl font-normal tracking-wider"
          letterAnimation="word"
        />
      </div>
    );
  }

  if (resultShort) {
    return (
      <div
        className={`w-full flex justify-center items-center mb-4 rounded-none ${layout.borderRadius.container}`}
        style={{
          backgroundColor: backgroundColor,
          height: `${height}px`,
        }}
      >
        <ResultStatementShort
          resultShort={resultShort}
          delay={delay}
          outerContainer={{
            height: height,
          }}
        />
      </div>
    );
  }

  return null;
};

export default ResultStatementBrickWork;

import React from "react";
import { useAnimationContext } from "../../../../../../core/context/AnimationContext";
//import { useThemeContext } from "../../../../../../core/context/ThemeContext";
import { ResultMetaData } from "../../../../utils/primitives/ResultMetaData";
import { ResultStatementShort } from "./ResultStatementShort";
import { swapResultWord } from "./_utils/helpers";
import { ResultStatementClassicProps } from "./_types/ResultStatementProps";
import {
  formatResultHeadline,
  isMatchAbandoned,
  resolvePrimaryResultText,
} from "../../../../utils/matchResultCopy";

export const ResultStatementClassic: React.FC<ResultStatementClassicProps> = ({
  result,
  resultShort,
  resultSummary,
  status,
  height,
  delay,
}) => {
  const { animations } = useAnimationContext();
  //const { selectedPalette } = useThemeContext();
  const TextAnimations = animations.text.main;

  // Get background color from theme (same as stats)
  //const backgroundColor = selectedPalette.container.backgroundTransparent.strong;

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
      <div className="w-full flex justify-center items-center mb-8">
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
      <div className="w-full flex flex-col items-center px-16 py-0 mb-16 justify-center gap-2">
        {/* Home Team */}
        <ResultMetaData
          value={resultSummary.homeTeam}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopyNoBg"
          className="text-center text-4xl font-bold"
          letterAnimation="word"
        />

        {/* Result Word */}
        <ResultMetaData
          value={swapResultWord(resultSummary.resultWord).toUpperCase()}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopyNoBg"
          className="text-center text-4xl font-bold"
          letterAnimation="word"
        />

        {/* Away Team */}
        <ResultMetaData
          value={resultSummary.awayTeam}
          animation={{ ...TextAnimations.copyIn, delay: delay + 1 }}
          variant="onContainerCopyNoBg"
          className="text-center text-4xl font-bold"
          letterAnimation="word"
        />
      </div>
    );
  }

  if (resultShort) {
    return (
      <div className="w-full flex justify-center items-center mb-8">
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

export default ResultStatementClassic;

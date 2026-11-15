import React from "react";
import { useVideoDataContext } from "../../../../core/context/VideoDataContext";
import { AnimatedImage } from "../../../../components/images";
import { VerticalStackTitleLogoName } from "../../../../components/layout/titleScreen/index";
import { useThemeContext } from "../../../../core/context/ThemeContext";
import { useAnimationContext } from "../../../../core/context/AnimationContext";
import { IntroPrimarySponsors } from "../../../../components/layout/sponsors";
import {
  BroadcastProHeadlineSecondary,
  BroadcastProHeadlineTitle,
} from "./headline";
import { resolveCompositionHeaderTitle } from "../../../../compositions/cricket/utils/scoreline/resolveScorelineHeaderDefaults";

export const BroadcastProIntro: React.FC = () => {
  const { club, metadata } = useVideoDataContext();
  const { animations } = useAnimationContext();
  const TextAnimations = animations.text.intro;
  const LogoAnimations = animations.image.intro.logo;
  const { fontClasses } = useThemeContext();

  return (
    <VerticalStackTitleLogoName
      alignment="center"
      Logo={
        <div className="w-full h-full flex justify-center py-8 items-center max-h-[500px] max-w-[500px]">
          <AnimatedImage
            src={club.logo?.url || ""}
            alt={club.name}
            width={"auto"}
            height={"auto"}
            fit="contain"
            animation={LogoAnimations.introIn}
            exitAnimation={LogoAnimations.introOut}
            exitFrame={LogoAnimations.introExitFrame}
          />
        </div>
      }
      Title={
        <BroadcastProHeadlineTitle
          text={resolveCompositionHeaderTitle(metadata.compositionId, metadata)}
          variant="intro"
          letterAnimation="word"
          animation={TextAnimations.mainTitle}
          exitAnimation={TextAnimations.introOut}
          exitFrame={TextAnimations.introExitFrame}
          fontFamily={fontClasses.heading?.family}
        />
      }
      Name={
        <BroadcastProHeadlineSecondary
          text={club.name}
          variant="intro"
          animation={TextAnimations.clubName}
          exitAnimation={TextAnimations.introOut}
          exitFrame={TextAnimations.introExitFrame}
          fontFamily={fontClasses.subheading?.family}
        />
      }
      PrimarySponsor={
        <IntroPrimarySponsors
          introIn={LogoAnimations.introIn}
          introOut={LogoAnimations.introOut}
          introExitFrame={LogoAnimations.introExitFrame}
        />
      }
    />
  );
};

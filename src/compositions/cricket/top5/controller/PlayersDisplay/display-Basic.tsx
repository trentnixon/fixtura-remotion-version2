import React from "react";
import PlayerRowBasic from "../PlayerRow/row-Basic";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { SponsorFooter } from "../../../sponsorFooter";
import { buildSingleItemFooterSponsors } from "../../../../../core/utils/sponsors";
import { PlayersDisplayProps } from "./_types/PlayersDisplayProps";
import { DEFAULT_CONTAINER_ANIMATION_DELAY } from "./_utils/constants";
import { BasicTop5StrongBand } from "../../layout/BasicTop5Bands";
import { calculateBasicListRowHeight } from "../../../utils/basic/calculateBasicListRowHeight";

const PlayersDisplayBasic: React.FC<PlayersDisplayProps> = ({
  players,
  title = "",
  footerLabel = "",
  sponsors,
}) => {
  const { selectedPalette, layout } = useThemeContext();
  const { heights } = layout;
  const { animations } = useAnimationContext();
  const parentAnimation = animations.container.main.parent;
  const itemAnimation = animations.container.main.itemContainer;

  const footerSponsors = buildSingleItemFooterSponsors({
    primaryForScreen: players[0]?.primaryForScreen,
    assignSponsors: players[0]?.assignSponsors,
    fallbackPrimary: sponsors,
  });

  const rowHeight = calculateBasicListRowHeight(heights.asset, players.length, {
    maxRowPx: 120,
  });

  return (
    <div className="flex h-full w-full flex-col p-0">
      <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden">
        <AnimatedContainer
          type="full"
          className="mx-8 flex w-full flex-col items-stretch overflow-visible"
          backgroundColor="none"
          animation={parentAnimation.containerIn}
          animationDelay={DEFAULT_CONTAINER_ANIMATION_DELAY}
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
              <BasicTop5StrongBand label={title} radius="top" delay={0} />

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
                  {players.map((player, index) => (
                    <PlayerRowBasic
                      key={player.name}
                      player={player}
                      index={index}
                      rowHeight={rowHeight}
                    />
                  ))}
                </div>
              </AnimatedContainer>

              <BasicTop5StrongBand
                label={footerLabel}
                radius="bottom"
                delay={0}
              />
            </div>
          </AnimatedContainer>
        </AnimatedContainer>
      </div>

      <div
        className="w-full shrink-0 overflow-hidden"
        style={{
          height: `${heights.footer}px`,
          maxHeight: `${heights.footer}px`,
        }}
      >
        <SponsorFooter sponsors={footerSponsors} />
      </div>
    </div>
  );
};

export default PlayersDisplayBasic;

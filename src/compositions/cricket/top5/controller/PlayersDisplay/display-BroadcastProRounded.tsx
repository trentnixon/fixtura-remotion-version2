import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { useAnimationContext } from "../../../../../core/context/AnimationContext";
import { useVideoDataContext } from "../../../../../core/context/VideoDataContext";
import { SponsorFooter } from "../../../sponsorFooter";
import { buildSingleItemFooterSponsors } from "../../../../../core/utils/sponsors";
import { BroadcastProRoundedCrestWell } from "../../../../../templates/variants/broadcastProRounded/components/crest";
import { BroadcastProRoundedStatMatrixTriple } from "../../../../../templates/variants/broadcastProRounded/components/stat";
import {
  BroadcastProRoundedGlassPanel,
  BroadcastProRoundedPlayerRankBadge,
  useBroadcastProRoundedPlayerRankingTheme,
  buildBroadcastProRoundedTop5StatMatrixCells,
} from "../../../utils/broadcastProRounded";
import { PlayersDisplayProps } from "./_types/PlayersDisplayProps";
import { PlayerData, TOP5_COMPOSITIONS } from "../../_types/types";
import { extractCompositionId } from "../../_utils/dataHelpers";
import { truncateText } from "../../layout/_utils/helpers";
import { getDefaultRestrictions } from "../PlayerRow/_utils/helpers";
import {
  calculatePlayerDelay,
  calculateExitFrame,
} from "../PlayerRow/_utils/calculations";
import {
  getCompositionSectionHeight,
  getMainContentSectionHeight,
} from "../../../../../core/utils/layoutHeights";

const GRID_CARD_HEIGHT_PX = 215;
/** Full-height crest column on the right (same treatment as featured #1). */
const GRID_CREST_WIDTH_PX = 96;
const GRID_CREST_CONTENT_GAP_PX = 12;
const FEATURED_CREST_WIDTH_PX = 136;
const FEATURED_CREST_CONTENT_GAP_PX = 16;
const FEATURED_CREST_HEIGHT_PX = 280;
const FEATURED_TEAM_NAME_LENGTH_EXTRA = 10;

const FeaturedCard: React.FC<{
  player: PlayerData;
  delay: number;
  exitFrame: number;
}> = ({ player, delay, exitFrame }) => {
  const { animations } = useAnimationContext();
  const containerAnimation = animations.container.main.itemContainer;
  const { layout, fontClasses } = useThemeContext();
  const { glass, text, accent, cs, selectedPalette } =
    useBroadcastProRoundedPlayerRankingTheme();
  const copyFont =
    fontClasses.body?.family ?? fontClasses.subheading?.family ?? "Rajdhani";
  const restrictions = getDefaultRestrictions();
  const statCells = buildBroadcastProRoundedTop5StatMatrixCells(player);

  const name = truncateText(player.name, restrictions.nameLength).toUpperCase();
  const team = truncateText(
    player.playedFor,
    restrictions.teamLength + FEATURED_TEAM_NAME_LENGTH_EXTRA,
  ).toUpperCase();

  return (
    <div className="overflow-hidden">
      <AnimatedContainer
        type="full"
        className={layout.borderRadius.container}
        backgroundColor="none"
        animation={containerAnimation.containerIn}
        animationDelay={delay}
        exitAnimation={containerAnimation.containerOut}
        exitFrame={exitFrame}
      >
        <BroadcastProRoundedGlassPanel
          glass={glass}
          className={cs("broadcastProRoundedPlayerRankingFeaturedInner")}
        >
          <BroadcastProRoundedPlayerRankBadge
            rank={1}
            placement="left"
            isFeatured
            className={cs(
              "broadcastProRoundedPlayerRankingRankBadgeFeaturedLeft",
            )}
            glass={glass}
            text={text}
            accent={accent}
            selectedPalette={selectedPalette}
            headingFont={copyFont}
          />
          <div className={cs("broadcastProRoundedPlayerRankingFeaturedBody")}>
            <div
              className="min-w-0 flex-1 self-center px-6 pb-4"
              style={{
                paddingRight:
                  FEATURED_CREST_WIDTH_PX + FEATURED_CREST_CONTENT_GAP_PX,
              }}
            >
              <h2
                className={cs("broadcastProRoundedPlayerRankingNameFeatured")}
                style={{
                  color: text.copy,
                  fontFamily: copyFont,
                  textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                }}
              >
                {name}
              </h2>
              <p
                className={cs("broadcastProRoundedPlayerRankingTeamFeatured")}
                style={{ color: text.secondary, fontFamily: copyFont }}
              >
                {team}
              </p>
              <BroadcastProRoundedStatMatrixTriple
                cells={statCells}
                tier="featuredTriple"
                headingFont={copyFont}
                text={text}
                glass={glass}
                accent={accent}
              />
            </div>
            <BroadcastProRoundedCrestWell
              tier="featured"
              logo={player.teamLogo}
              teamName={player.playedFor}
              delay={delay + 5}
              glass={glass}
              containerHeight={FEATURED_CREST_HEIGHT_PX}
              showBorder
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 0,
                width: FEATURED_CREST_WIDTH_PX,
                minWidth: FEATURED_CREST_WIDTH_PX,
                height: "100%",
                minHeight: "100%",
              }}
            />
          </div>
        </BroadcastProRoundedGlassPanel>
      </AnimatedContainer>
    </div>
  );
};

const GridCard: React.FC<{
  player: PlayerData;
  rank: number;
  index: number;
  exitFrame: number;
}> = ({ player, rank, index, exitFrame }) => {
  const { animations } = useAnimationContext();
  const containerAnimation = animations.container.main.itemContainer;
  const delay = calculatePlayerDelay(index);
  const { layout, fontClasses } = useThemeContext();
  const { glass, text, accent, cs, selectedPalette } =
    useBroadcastProRoundedPlayerRankingTheme();
  const copyFont =
    fontClasses.body?.family ?? fontClasses.subheading?.family ?? "Rajdhani";
  const restrictions = getDefaultRestrictions();
  const statCells = buildBroadcastProRoundedTop5StatMatrixCells(player);

  const name = truncateText(player.name, restrictions.nameLength).toUpperCase();
  const team = truncateText(
    player.playedFor,
    restrictions.teamLength,
  ).toUpperCase();

  return (
    <div className="overflow-hidden">
      <AnimatedContainer
        type="full"
        className={layout.borderRadius.container}
        backgroundColor="none"
        animation={containerAnimation.containerIn}
        animationDelay={delay}
        exitAnimation={containerAnimation.containerOut}
        exitFrame={exitFrame}
      >
        <BroadcastProRoundedGlassPanel
          glass={glass}
          className={`${cs("broadcastProRoundedPlayerRankingGridCard")} !gap-0`}
          style={{
            height: GRID_CARD_HEIGHT_PX,
            minHeight: GRID_CARD_HEIGHT_PX,
            maxHeight: GRID_CARD_HEIGHT_PX,
          }}
        >
          <BroadcastProRoundedPlayerRankBadge
            rank={rank}
            placement="left"
            isFeatured={false}
            className={cs("broadcastProRoundedPlayerRankingRankBadgeGridLeft")}
            glass={glass}
            text={text}
            accent={accent}
            selectedPalette={selectedPalette}
            headingFont={copyFont}
          />
          <div
            className="flex min-h-0 min-w-0 flex-1 flex-col justify-center overflow-hidden"
            style={{
              paddingRight: GRID_CREST_WIDTH_PX + GRID_CREST_CONTENT_GAP_PX,
            }}
          >
            <h3
              className={`${cs("broadcastProRoundedPlayerRankingNameGridTop5")} shrink-0`}
              style={{
                color: text.copy,
                fontFamily: copyFont,
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              {name}
            </h3>
            <p
              className={cs("broadcastProRoundedPlayerRankingTeamGridTop5")}
              style={{ color: text.muted, fontFamily: copyFont }}
            >
              {team}
            </p>
            <BroadcastProRoundedStatMatrixTriple
              cells={statCells}
              tier="gridTriple"
              headingFont={copyFont}
              text={text}
              glass={glass}
              accent={accent}
            />
          </div>
          <BroadcastProRoundedCrestWell
            tier="grid"
            logo={player.teamLogo}
            teamName={player.playedFor}
            delay={delay + 5}
            glass={glass}
            containerHeight={GRID_CARD_HEIGHT_PX}
            showBorder
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              width: GRID_CREST_WIDTH_PX,
              minWidth: GRID_CREST_WIDTH_PX,
              height: "100%",
              minHeight: "100%",
            }}
          />
        </BroadcastProRoundedGlassPanel>
      </AnimatedContainer>
    </div>
  );
};

const PlayersDisplayBroadcastProRounded: React.FC<PlayersDisplayProps> = ({
  players,
  sponsors,
}) => {
  const { animations } = useAnimationContext();
  const { data } = useVideoDataContext();
  const { timings, videoMeta } = data;
  const compositionId = extractCompositionId(videoMeta);
  const centerTop5Main =
    compositionId === TOP5_COMPOSITIONS.BATTING ||
    compositionId === TOP5_COMPOSITIONS.BOWLING;
  const panelAnimation = animations.container.main.itemContainerOuter;
  const { layout } = useThemeContext();
  const { heights } = layout;
  const { cs } = useBroadcastProRoundedPlayerRankingTheme();
  const mainContentHeight = getMainContentSectionHeight(heights);
  const compositionHeight = getCompositionSectionHeight(heights);

  const exitFrame = calculateExitFrame(timings);
  const [featured, ...rest] = players;
  const gridPlayers = rest.slice(0, 4);

  const footerSponsors = buildSingleItemFooterSponsors({
    primaryForScreen: players[0]?.primaryForScreen,
    assignSponsors: players[0]?.assignSponsors,
    fallbackPrimary: sponsors,
  });

  return (
    <div
      className="flex w-full flex-col p-0"
      style={{ height: `${compositionHeight}px` }}
    >
      <AnimatedContainer
        type="full"
        className={cs("broadcastProRoundedPlayerRankingAnimatedContainer")}
        backgroundColor="none"
        animation={panelAnimation.containerIn}
        exitAnimation={panelAnimation.containerOut}
        style={{ height: `${mainContentHeight}px` }}
      >
        <div
          className={`${cs("broadcastProRoundedPlayerRankingScrollShell")}${centerTop5Main ? " justify-center" : ""}`}
        >
          <div className={cs("broadcastProRoundedPlayerRankingContentStack")}>
            {featured ? (
              <FeaturedCard
                player={featured}
                delay={calculatePlayerDelay(0)}
                exitFrame={exitFrame}
              />
            ) : null}

            {gridPlayers.length > 0 ? (
              <div className={cs("broadcastProRoundedPlayerRankingGridTop5")}>
                {gridPlayers.map((player, i) => (
                  <GridCard
                    key={`${player.name}-${i + 2}`}
                    player={player}
                    rank={i + 2}
                    index={i + 1}
                    exitFrame={exitFrame}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </AnimatedContainer>
      <div className="flex-shrink-0" style={{ height: `${heights.footer}px` }}>
        <SponsorFooter sponsors={footerSponsors} />
      </div>
    </div>
  );
};

export default PlayersDisplayBroadcastProRounded;

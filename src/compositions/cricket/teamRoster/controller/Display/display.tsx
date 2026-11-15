import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import RosterPlayerList from "../../layout/RosterPlayerList/playerList";
import { AnimatedContainer } from "../../../../../components/containers/AnimatedContainer";
import { AccountTeamLarge, AgainstTeamLarge } from "../../layout/RosterHeader";
import { TwoMetaValuesSubtleWrapper } from "../../layout/Metadata/TwoMetaValues";
import {
  formatDate,
  truncateText,
  formatGroundLocation,
} from "../../../utils/utils-text";
import { VS } from "../../layout/Metadata/VS";
import { RosterDisplayProps } from "./_types/RosterDisplayProps";
import {
  DEFAULT_CONTAINER_ANIMATION,
  DEFAULT_CONTAINER_EXIT_ANIMATION,
} from "./_utils/animations";
import { getBackgroundColor } from "./_utils/helpers";
import {
  ACCOUNT_TEAM_LOGO_SIZE,
  AGAINST_TEAM_LOGO_SIZE,
} from "./_utils/constants";

const RosterDisplay: React.FC<RosterDisplayProps> = ({ roster }) => {
  const { selectedPalette } = useThemeContext();
  const backgroundColor = getBackgroundColor(selectedPalette);

  return (
    <div className="flex h-full w-full flex-col justify-center p-0">
      <AnimatedContainer
        type="full"
        className="mx-8 flex w-full shrink-0 flex-col overflow-hidden"
        backgroundColor="none"
        animation={DEFAULT_CONTAINER_ANIMATION}
        animationDelay={0}
        exitAnimation={DEFAULT_CONTAINER_EXIT_ANIMATION}
      >
        <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-lg">
          <TwoMetaValuesSubtleWrapper
            bandRadius="top"
            values={[
              formatDate(roster.date),
              truncateText(formatGroundLocation(roster.ground), 50),
            ]}
          />

          <div
            className="flex shrink-0 flex-row items-center justify-between gap-2 py-10"
            style={{ backgroundColor }}
          >
            <RosterPlayerList roster={roster} gap="gap-4" paddingClass="p-4" />
            <div className="flex shrink-0 flex-col gap-2 p-3">
              <AccountTeamLarge
                roster={roster}
                logoSize={ACCOUNT_TEAM_LOGO_SIZE}
                compact
              />
              <VS variant="onContainerCopy" />
              <AgainstTeamLarge
                roster={roster}
                logoSize={AGAINST_TEAM_LOGO_SIZE}
                compact
              />
            </div>
          </div>
          <TwoMetaValuesSubtleWrapper
            bandRadius="bottom"
            values={[roster.gradeName, roster.round]}
          />
        </div>
      </AnimatedContainer>
    </div>
  );
};

export default RosterDisplay;

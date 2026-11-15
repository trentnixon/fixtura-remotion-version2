import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { csClass } from "../../../../../compositions/cricket/utils/broadcastProRounded/componentStyles";
import type { BroadcastProRoundedGlassStyle } from "../../../../../compositions/cricket/utils/broadcastProRounded/glass";

export interface BroadcastProRoundedMatchupResultTeamSeparatorProps {
  glass: BroadcastProRoundedGlassStyle;
  className?: string;
}

/** Horizontal rule between home and away blocks on Results fixture cards. */
export const BroadcastProRoundedMatchupResultTeamSeparator: React.FC<
  BroadcastProRoundedMatchupResultTeamSeparatorProps
> = ({ glass, className = "" }) => {
  const { componentStyles } = useThemeContext();
  const separatorClass = csClass(
    componentStyles,
    "broadcastProRoundedMatchupResultTeamSeparator",
  );

  return (
    <div
      className={`${separatorClass} ${className}`.trim()}
      role="separator"
      aria-hidden
    >
      <div className="w-full" style={{ borderTop: glass.border }} />
    </div>
  );
};

import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import { csClass } from "../../../../../compositions/cricket/utils/broadcastPro/componentStyles";
import type { BroadcastProGlassStyle } from "../../../../../compositions/cricket/utils/broadcastPro/glass";

export interface BroadcastProMatchupResultTeamSeparatorProps {
  glass: BroadcastProGlassStyle;
  className?: string;
}

/** Horizontal rule between home and away blocks on Results fixture cards. */
export const BroadcastProMatchupResultTeamSeparator: React.FC<
  BroadcastProMatchupResultTeamSeparatorProps
> = ({ glass, className = "" }) => {
  const { componentStyles } = useThemeContext();
  const separatorClass = csClass(
    componentStyles,
    "broadcastProMatchupResultTeamSeparator",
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

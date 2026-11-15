import { TeamData } from "../../types";

export interface BaseLayoutProps {
  team: TeamData;
  delay: number;
  LadderRowHeight: number;
  place: number;
  bgColorClass?: string;
  /** Row corner radius utility class (Basic upcoming uses `rounded-lg`) */
  rowRadiusClass?: string;
  /** Logo `object-fit` inside the row plate (Basic uses `cover` for circular crop) */
  teamLogoFit?: "contain" | "cover" | "fill" | "none" | "scale-down";
  /** Extra classes on the logo plate (e.g. `p-1` for circular Basic rows) */
  teamLogoPlateClassName?: string;
}

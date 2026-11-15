import { RosterDataItem } from "../../../_types/types";

/**
 * Props interface for RosterPlayerList component
 */
export interface RosterPlayerListProps {
  roster: RosterDataItem;
  className?: string;
  gap?: string;
  /** Tailwind padding on list inner (default `p-8`) */
  paddingClass?: string;
}

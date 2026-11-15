import { PlayerData } from "../../../_types/types";
import { Sponsor } from "../../../../../../core/types/data/sponsors";

/**
 * Props interface for PlayersDisplay components
 */
export interface PlayersDisplayProps {
  players: PlayerData[];
  title?: string;
  /** Grade / grouping shown in the bottom strong band (Basic template) */
  footerLabel?: string;
  sponsors: Sponsor[];
}

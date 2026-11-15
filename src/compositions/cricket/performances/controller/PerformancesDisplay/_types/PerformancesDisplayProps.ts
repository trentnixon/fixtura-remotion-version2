import { PerformanceData } from "../../../_types/types";
import { AssignSponsors } from "../../../../_types/composition-types";
import type { Sponsor } from "../../../../../../core/types/data/sponsors";

export interface PerformancesDisplayProps {
  performances: PerformanceData[];
  itemsPerScreen: number;
  screenIndex: number;
  /** Top strong band (composition title) */
  title?: string;
  /** Bottom strong band (e.g. grouping category) */
  footerLabel?: string;
}

export interface PerformancesDisplayWithSponsorsProps
  extends PerformancesDisplayProps {
  assignSponsors?: AssignSponsors;
  footerSponsors?: Sponsor[];
}

import { Team, TeamLogo as TeamLogoType } from "../../../../_types/types";

export interface TeamsSectionProps {
  type: string;
  homeTeam: Team;
  awayTeam: Team;
  homeTeamLogo?: TeamLogoType;
  awayTeamLogo?: TeamLogoType;
  delay: number;
  outerContainer: object;
  backgroundColor?: string;
  height?: number;
  className?: string;
}

export interface HorizontalTeamsSectionProps {
  type: string;
  Team: Team;
  TeamLogo?: TeamLogoType;
  delay: number;
  outerContainer: object;
  backgroundColor?: string;
  height?: number;
  firstInningsScore?: string;
}

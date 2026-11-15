import React from "react";
import { useThemeContext } from "../../../../../core/context/ThemeContext";
import MatchCard from "../../layout/MatchCard/card";
import { SponsorFooter } from "../../../sponsorFooter";
import { useVideoDataContext } from "../../../../../core/context/VideoDataContext";
import MatchCardClubOnlyBasic from "../../layout/MatchCard/card-Basic-ClubOnly";
import { ResultSingleDisplayProps } from "./_types/ResultSingleDisplayProps";

const ResultSingleDisplay: React.FC<ResultSingleDisplayProps> = ({ match }) => {
  const { layout } = useThemeContext();
  const { heights } = layout;
  const { isAccountClub } = useVideoDataContext();

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col justify-center overflow-hidden px-8">
        {isAccountClub ? (
          <MatchCardClubOnlyBasic match={match} />
        ) : (
          <MatchCard match={match} />
        )}
      </div>
      <div style={{ height: `${heights.footer}px` }}>
        <SponsorFooter
          assignSponsors={match.assignSponsors}
          primaryForScreen={match.primaryForScreen}
        />
      </div>
    </div>
  );
};

export default ResultSingleDisplay;

import React from "react";

type BasicResultsCardShellProps = {
  children: React.ReactNode;
  className?: string;
};

/** Rounded outer frame for Basic weekend-results match rows. */
export const BasicResultsCardShell: React.FC<BasicResultsCardShellProps> = ({
  children,
  className = "",
}) => (
  <div
    className={`mx-8 flex h-full w-auto min-w-0 flex-col overflow-hidden rounded-lg ${className}`.trim()}
  >
    {children}
  </div>
);

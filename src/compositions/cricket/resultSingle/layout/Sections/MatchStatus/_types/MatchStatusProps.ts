import type { ColorVariant } from "../../../../../../../components/typography/AnimatedText";

export interface MatchStatusProps {
  status: string;
  result: string;
  delay: number;
  height?: number;
  outerContainer?: object;
  /** Use `onContainerCopyNoBg` on the shared low panel; `onContainerCopy` when the band has its own fill */
  copyVariant?: ColorVariant;
}

import { ColorVariant } from "../../../../../../components/typography/AnimatedText";

/**
 * Props interface for TwoMetaValues components
 */
export interface TwoMetaValuesProps {
  values: [string, string];
  variant?: ColorVariant;
  /** Rounds the metadata band to match Basic `rounded-lg` cards */
  bandRadius?: "top" | "bottom";
}

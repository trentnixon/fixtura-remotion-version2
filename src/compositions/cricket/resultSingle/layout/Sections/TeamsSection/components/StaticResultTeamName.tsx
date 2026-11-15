import React from "react";
import {
  applyContrastSafety,
  getVariantStyles,
} from "../../../../../../../components/typography/config/variants";
import { ColorVariant } from "../../../../../../../components/typography/AnimatedText";
import { useThemeContext } from "../../../../../../../core/context/ThemeContext";
import { DEFAULT_VARIANT } from "../../../../../utils/primitives/_utils/constants";
import { useFontFamily } from "../../../../../utils/primitives/_utils/helpers";

type StaticResultTeamNameProps = {
  value: string;
  className?: string;
  variant?: string | ColorVariant;
  style?: React.CSSProperties;
};

/** Team name label with theme styles only — no Remotion text animation. */
export const StaticResultTeamName: React.FC<StaticResultTeamNameProps> = ({
  value,
  className = "",
  variant = DEFAULT_VARIANT,
  style,
}) => {
  const fontFamily = useFontFamily();
  const { componentStyles, selectedPalette } = useThemeContext();

  const baseComponentStyle = (componentStyles.ResultTeamName ||
    componentStyles.bodyText || { className: "", style: {} }) as {
    className: string;
    style: React.CSSProperties;
  };
  const variantStyles = getVariantStyles(variant, selectedPalette);
  const textColor = variantStyles.color
    ? applyContrastSafety(variantStyles.color, variant, selectedPalette, true)
    : variantStyles.color;

  return (
    <div
      className={`${baseComponentStyle.className ?? ""} ${className}`.trim()}
      style={{
        ...baseComponentStyle.style,
        ...variantStyles.additionalStyles,
        color: textColor ?? undefined,
        ...(fontFamily ? { fontFamily } : {}),
        ...style,
      }}
    >
      {value}
    </div>
  );
};

// src/components/backgrounds/BGImageAnimation.tsx

import { useVideoDataContext } from "../../core/context/VideoDataContext";
import { useThemeContext } from "../../core/context/ThemeContext";
import { resolveBackgroundRenderPlan } from "./resolveBackgroundRenderPlan";
import { logUnsupportedBackgroundDiagnostic } from "./resolveValidatedBackgroundRoute";
import { RenderBackgroundFromPlan } from "./renderBackgroundFromPlan";

export {
  buildProductionCompositionIds,
  listProductionCompositionIds,
  resolveBackgroundIngress,
} from "./backgroundPort";
export {
  resolveBackgroundRenderPlan,
  type BackgroundRenderPlan,
} from "./resolveBackgroundRenderPlan";
export type {
  ProductionCompositionIds,
  ResolvedBackgroundIngress,
} from "./backgroundPort";

// Import all background variants
import { SolidBackground as SolidBg } from "./variants/Solid/SolidBackground";
import { GradientBackground as GradientBg } from "./variants/Gradient/GradientBackground";
import { ImageBackground as ImageBg } from "./variants/Image";
import { VideoBackground as VideoBg } from "./variants/Video/VideoBackground";

// Import NoiseBackground components
import { NOISE_VARIANTS } from "./variants/NoiseBackground/config";
import FloatingParticles from "./variants/NoiseBackground/variants/FloatingParticles";
import PulsingCircles from "./variants/NoiseBackground/variants/PulsingCircles";
import DigitalRain from "./variants/NoiseBackground/variants/DigitalRain";
import SpokesGraphics from "./variants/NoiseBackground/variants/SpokesGraphics";

//import { LayeredBackground as LayeredBg } from "./variants/LayeredBackground";
import { AnimatedBackground as AnimatedBg } from "./variants/AnimatedBackground";
import { PatternBackground } from "./variants/Patterns";
import ParticleBackground from "./variants/Particles";
import TextureBackground from "./variants/Textures/TextureBackground";
import { LuminanceBackground } from "./variants/Luminance";

// Export all background variants
export const BackgroundComponents = {
  Solid: SolidBg,
  Gradient: GradientBg,
  Image: ImageBg,
  Video: VideoBg,
  Graphics: SpokesGraphics,
  Pattern: PatternBackground,
  Particle: ParticleBackground,
  Texture: TextureBackground,
  Luminance: LuminanceBackground,
  Noise: {
    FloatingParticles,
    PulsingCircles,
    DigitalRain,
    Spokes: SpokesGraphics,
  },
  Animated: AnimatedBg,
};

// Export noise variants for template configuration
export const NoiseVariants = NOISE_VARIANTS;

// Export types and constants
export * from "./config";

// Background component
export const SelectTemplateBackground = () => {
  const { video } = useVideoDataContext();
  const { selectedPalette } = useThemeContext();
  const plan = resolveBackgroundRenderPlan({
    wire: video.templateVariation ?? {},
    palette: selectedPalette,
  });

  if (plan.route.kind === "unsupported") {
    logUnsupportedBackgroundDiagnostic(plan.route.diagnostic);
    return <SolidBackground />;
  }

  return <RenderBackgroundFromPlan plan={plan} />;
};

const SolidBackground = () => {
  return <SolidBg />;
};

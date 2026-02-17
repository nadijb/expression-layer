import type { Profile } from "@/types/profile";
import type { GradientTier } from "./gradients";

/** Density → padding/gap classes */
export function getDensityClasses(density: Profile["presentation"]["density_preference"]) {
  switch (density) {
    case "minimal":
      return { padding: "p-2", gap: "gap-2", cardPadding: "p-3" };
    case "standard":
      return { padding: "p-3", gap: "gap-3", cardPadding: "p-4" };
    case "dense":
      return { padding: "p-4", gap: "gap-4", cardPadding: "p-5" };
  }
}

/** Layout appetite → grid columns */
export function getLayoutColumns(appetite: Profile["presentation"]["layout_appetite"]) {
  switch (appetite) {
    case "compact":
      return "grid-cols-1";
    case "balanced":
      return "grid-cols-1 md:grid-cols-2";
    case "spacious":
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  }
}

/** Text tolerance → visibility flags */
export function getTextVisibility(tolerance: Profile["presentation"]["text_tolerance"]) {
  return {
    showSecondary: tolerance !== "short",
    showLabels: tolerance !== "short",
    showEverything: tolerance === "long",
  };
}

/** Font size classes for large_text accessibility */
export function getFontClasses(largeText: boolean) {
  return {
    base: largeText ? "text-lg" : "text-sm",
    heading: largeText ? "text-xl" : "text-base",
    label: largeText ? "text-base" : "text-xs",
    value: largeText ? "text-lg font-semibold" : "text-sm font-semibold",
  };
}

/** Motion classes */
export function getMotionClasses(reducedMotion: boolean) {
  return reducedMotion ? "transition-none" : "transition-all duration-200 ease-in-out";
}

/** Contrast classes */
export function getContrastClasses(highContrast: boolean) {
  return {
    border: highContrast ? "border-2" : "border",
    shadow: highContrast ? "shadow-md" : "shadow-sm",
  };
}

/** Map profile risk_visual_intensity to internal gradient tier */
function mapRiskToGradientTier(
  intensity: Profile["presentation"]["risk_visual_intensity"],
): GradientTier {
  switch (intensity) {
    case "soft":
      return "soft";
    case "standard":
      return "moderate";
    case "strong":
      return "vivid";
  }
}

/** Gradient tier from profile */
export function getGradientTier(profile: Profile): GradientTier {
  if (profile.user_profile.accessibility_needs.high_contrast) return "vivid";
  return mapRiskToGradientTier(profile.presentation.risk_visual_intensity);
}

/** Default element mode → initial expanded state */
export function getDefaultExpanded(
  mode: Profile["interaction_blueprint"]["default_element_mode"],
): boolean {
  return mode === "expanded" || mode === "details";
}

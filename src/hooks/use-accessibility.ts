"use client";

import { useProfile } from "./use-profile";
import {
  getFontClasses,
  getMotionClasses,
  getContrastClasses,
  getGradientTier,
} from "@/lib/profile-helpers";
import { getOpacity, type GradientTier } from "@/lib/gradients";

export function useAccessibility() {
  const profile = useProfile();
  const { accessibility_needs } = profile.user_profile;

  return {
    fonts: getFontClasses(accessibility_needs.large_text),
    motion: getMotionClasses(accessibility_needs.reduced_motion),
    contrast: getContrastClasses(accessibility_needs.high_contrast),
    gradientTier: getGradientTier(profile) as GradientTier,
    opacity: getOpacity(profile.presentation.color_intensity),
    largeText: accessibility_needs.large_text,
    reducedMotion: accessibility_needs.reduced_motion,
    highContrast: accessibility_needs.high_contrast,
  };
}

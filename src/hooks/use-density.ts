"use client";

import { useProfile } from "./use-profile";
import { getDensityClasses } from "@/lib/profile-helpers";

export function useDensity() {
  const profile = useProfile();
  return getDensityClasses(profile.presentation.density_preference);
}

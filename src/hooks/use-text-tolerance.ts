"use client";

import { useProfile } from "./use-profile";
import { getTextVisibility } from "@/lib/profile-helpers";

export function useTextTolerance() {
  const profile = useProfile();
  return getTextVisibility(profile.presentation.text_tolerance);
}

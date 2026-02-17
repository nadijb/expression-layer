"use client";

import { useContext } from "react";
import { ProfileContext } from "@/components/providers/profile-provider";
import type { Profile } from "@/types/profile";

export function useProfile(): Profile {
  const profile = useContext(ProfileContext);
  if (!profile) {
    throw new Error("useProfile must be used within ProfileProvider after session init");
  }
  return profile;
}

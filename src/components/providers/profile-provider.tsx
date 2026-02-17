"use client";

import { createContext, type ReactNode } from "react";
import type { Profile } from "@/types/profile";
import { useIxStore } from "@/hooks/use-ix-store";

export const ProfileContext = createContext<Profile | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const profile = useIxStore((s) => s.profile);

  return (
    <ProfileContext.Provider value={profile}>
      {children}
    </ProfileContext.Provider>
  );
}

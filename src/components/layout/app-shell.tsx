"use client";

import { SystemRegion } from "./system-region";
import { ChatRegion } from "./chat-region";
import { ProfileProvider } from "@/components/providers/profile-provider";
import { useSessionInit } from "@/hooks/use-session-init";
import { useIxStore } from "@/hooks/use-ix-store";
import { LoadingSkeleton } from "@/components/layout/loading-skeleton";
import { ErrorState } from "@/components/layout/error-state";

export function AppShell() {
  useSessionInit();

  const isLoading = useIxStore((s) => s.isLoading);
  const error = useIxStore((s) => s.error);
  const profile = useIxStore((s) => s.profile);

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorState message={error} />;
  if (!profile) return null;

  return (
    <ProfileProvider>
      <div className="flex h-screen w-screen overflow-hidden">
        <div className="w-[65%] min-w-0 border-r border-border">
          <SystemRegion />
        </div>
        <div className="w-[35%] min-w-0">
          <ChatRegion />
        </div>
      </div>
    </ProfileProvider>
  );
}

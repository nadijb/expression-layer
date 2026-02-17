"use client";

import { AlertCircle } from "lucide-react";

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="glass-card flex flex-col items-center gap-4 rounded-lg p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-400" />
        <h2 className="text-lg font-semibold">Failed to Load</h2>
        <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

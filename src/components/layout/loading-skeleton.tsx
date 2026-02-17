"use client";

export function LoadingSkeleton() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <div className="w-[65%] border-r border-border p-4">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass-card rounded-lg p-4 animate-pulse">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-5 w-5 rounded bg-muted" />
                <div className="h-5 w-32 rounded bg-muted" />
              </div>
              <div className="space-y-2">
                <div className="h-16 rounded bg-muted" />
                <div className="h-16 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[35%] flex items-center justify-center">
        <div className="h-12 w-12 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}

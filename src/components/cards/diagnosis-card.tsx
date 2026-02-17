"use client";

import { cn } from "@/lib/utils";
import { ClipboardList, AlertTriangle } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { DiagnosisItem } from "@/types/elements";

export function DiagnosisCard({ item }: { item: DiagnosisItem }) {
  const { fonts, motion, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const density = useDensity();
  const ui = item._ui;

  return (
    <div
      className={cn(
        "relative glass-card rounded-lg overflow-hidden",
        density.cardPadding,
        "pl-5",
        motion
      )}
    >
      <UrgencyIndicator color={ui.urgency_color} tier={gradientTier} />

      {/* Top row: name + status badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{item.name}</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <GradientBadge badge={ui.status_badge} tier={gradientTier} />
          {ui.confidence_badge && (
            <GradientBadge badge={ui.confidence_badge} tier={gradientTier} />
          )}
        </div>
      </div>

      {/* Code display */}
      <p className={cn(fonts.label, "text-muted-foreground mb-2")}>
        {ui.code_display}
      </p>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Onset</span>
          <p className={cn(fonts.label, "font-medium")}>{ui.onset_display}</p>
        </div>
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Confidence</span>
          <p className={cn(fonts.label, "font-medium capitalize")}>{item.confidence}</p>
        </div>
        {text.showSecondary && (
          <>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Source</span>
              <p className={cn(fonts.label, "font-medium")}>{item.source}</p>
            </div>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Last updated</span>
              <p className={cn(fonts.label, "font-medium")}>
                {new Date(item.last_updated).toLocaleDateString()}
              </p>
            </div>
          </>
        )}
      </div>

      {text.showEverything && item._enriched.needs_review && (
        <div className="mt-2 flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-1">
          <AlertTriangle className="h-3.5 w-3.5 text-ix-amber" />
          <span className={cn(fonts.label, "text-ix-amber font-medium")}>
            Needs review — {item._enriched.days_since_updated}d since last update
          </span>
        </div>
      )}
    </div>
  );
}

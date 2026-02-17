"use client";

import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { SymptomItem } from "@/types/elements";

export function SymptomCard({ item }: { item: SymptomItem }) {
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

      {/* Top row: name + severity */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{item.name}</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <GradientBadge badge={ui.severity_badge} tier={gradientTier} />
          {ui.source_badge && (
            <GradientBadge badge={ui.source_badge} tier={gradientTier} />
          )}
        </div>
      </div>

      {/* Severity label */}
      <p className={cn(fonts.label, "mb-2 font-medium capitalize")}>
        Severity: {item.severity}
      </p>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Onset</span>
          <p className={cn(fonts.label, "font-medium")}>{ui.onset_display}</p>
        </div>
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Last reported</span>
          <p className={cn(fonts.label, "font-medium")}>{ui.reported_display}</p>
        </div>
        {text.showSecondary && (
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Source</span>
            <p className={cn(fonts.label, "font-medium")}>{item.source}</p>
          </div>
        )}
      </div>

      {text.showEverything && item._enriched.is_recent && (
        <div className="mt-2 rounded-md bg-orange-50 px-2 py-1">
          <span className={cn(fonts.label, "text-ix-orange font-medium")}>
            Recently reported — {item._enriched.days_since_reported}d ago
          </span>
        </div>
      )}
    </div>
  );
}

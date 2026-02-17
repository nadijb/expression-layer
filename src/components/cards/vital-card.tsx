"use client";

import { cn } from "@/lib/utils";
import { Activity } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { VitalItem } from "@/types/elements";

export function VitalCard({ item }: { item: VitalItem }) {
  const { fonts, motion, gradientTier, opacity } = useAccessibility();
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

      {/* Top row: type + badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{ui.type_display}</span>
        </div>
        <GradientBadge
          badge={ui.interpretation_badge}
          tier={gradientTier}
          intensity={opacity === "opacity-60" ? "low" : opacity === "opacity-80" ? "medium" : "high"}
        />
      </div>

      {/* Value prominently displayed */}
      <div className="mb-2">
        <span className="text-2xl font-bold tracking-tight">{item.value}</span>
        <span className={cn(fonts.label, "ml-1 text-muted-foreground")}>{item.unit}</span>
      </div>

      {/* Detail rows */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className={cn(fonts.label, "text-muted-foreground")}>Interpretation</span>
          <span className={cn(fonts.label, "font-medium")}>{item.interpretation}</span>
        </div>
        {text.showSecondary && (
          <>
            <div className="flex items-center justify-between">
              <span className={cn(fonts.label, "text-muted-foreground")}>Recorded</span>
              <span className={cn(fonts.label)}>{ui.recency_display}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className={cn(fonts.label, "text-muted-foreground")}>Source</span>
              <span className={cn(fonts.label)}>{item.source}</span>
            </div>
          </>
        )}
        {text.showEverything && item._enriched.is_abnormal && (
          <div className="mt-1 rounded-md bg-red-50 px-2 py-1">
            <span className={cn(fonts.label, "text-ix-red font-medium")}>
              Abnormal reading — urgency score {item._enriched.urgency_score}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

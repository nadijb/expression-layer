"use client";

import { cn } from "@/lib/utils";
import { FlaskConical, AlertCircle } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { LabResultItem } from "@/types/elements";

export function LabResultCard({ item }: { item: LabResultItem }) {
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

      {/* Top row: test name + flag */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{item.test_name}</span>
        </div>
        <GradientBadge badge={ui.flag_badge} tier={gradientTier} />
      </div>

      {/* Value display */}
      <div className="mb-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight">{item.value}</span>
        <span className={cn(fonts.label, "text-muted-foreground")}>{item.unit}</span>
        {item.ref_range && (
          <span className={cn(fonts.label, "text-muted-foreground")}>
            (ref: {item.ref_range})
          </span>
        )}
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Collected</span>
          <p className={cn(fonts.label, "font-medium")}>{ui.collected_display}</p>
        </div>
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Status</span>
          <p className={cn(fonts.label, "font-medium")}>{ui.status_display}</p>
        </div>
        {text.showSecondary && item.code && (
          <div className="col-span-2">
            <span className={cn(fonts.label, "text-muted-foreground")}>Code</span>
            <p className={cn(fonts.label, "font-medium")}>
              {item.code_system?.toUpperCase()} {item.code}
            </p>
          </div>
        )}
      </div>

      {/* Abnormal indicator */}
      {item._enriched.is_abnormal && (
        <div className="mt-2 flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1">
          <AlertCircle className="h-3.5 w-3.5 text-ix-red" />
          <span className={cn(fonts.label, "text-ix-red font-medium")}>
            Abnormal result — outside reference range
          </span>
        </div>
      )}
    </div>
  );
}

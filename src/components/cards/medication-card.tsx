"use client";

import { cn } from "@/lib/utils";
import { Pill, Clock } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { MedicationItem } from "@/types/elements";

export function MedicationCard({ item }: { item: MedicationItem }) {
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

      {/* Top row: drug name + adherence */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <Pill className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{item.name}</span>
        </div>
        <GradientBadge badge={ui.adherence_badge} tier={gradientTier} />
      </div>

      {/* Dose info */}
      <p className={cn(fonts.base, "font-medium mb-2")}>{ui.dose_display}</p>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Route</span>
          <p className={cn(fonts.label, "font-medium capitalize")}>{item.route}</p>
        </div>
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Frequency</span>
          <p className={cn(fonts.label, "font-medium")}>{item.frequency}</p>
        </div>
        {text.showSecondary && (
          <>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Prescriber</span>
              <p className={cn(fonts.label, "font-medium")}>{item.prescriber}</p>
            </div>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Duration</span>
              <p className={cn(fonts.label, "font-medium")}>{ui.duration_display}</p>
            </div>
          </>
        )}
        {text.showEverything && (
          <>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Start</span>
              <p className={cn(fonts.label, "font-medium")}>
                {new Date(item.start_date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Status</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <p className={cn(fonts.label, "font-medium")}>
                  {item._enriched.is_ongoing ? "Ongoing" : "Completed"}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {text.showEverything && item._enriched.adherence_concern && (
        <div className="mt-2 rounded-md bg-amber-50 px-2 py-1">
          <span className={cn(fonts.label, "text-ix-amber font-medium")}>
            Adherence concern — {item.adherence_estimate}
          </span>
        </div>
      )}
    </div>
  );
}

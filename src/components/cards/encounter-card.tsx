"use client";

import { cn } from "@/lib/utils";
import { Calendar, Clock, UserCheck } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { EncounterItem } from "@/types/elements";

export function EncounterCard({ item }: { item: EncounterItem }) {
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

      {/* Top row: reason + type badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.base, "font-semibold")}>{item.reason}</span>
        </div>
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
            "bg-accent text-accent-foreground"
          )}
        >
          {ui.visit_type_display}
        </span>
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-1.5">
          <UserCheck className="h-3.5 w-3.5 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Provider</span>
            <p className={cn(fonts.label, "font-medium")}>{item.provider}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>When</span>
            <p className={cn(fonts.label, "font-medium")}>{ui.when_display}</p>
          </div>
        </div>
        {text.showSecondary && (
          <>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Duration</span>
              <p className={cn(fonts.label, "font-medium")}>{ui.duration_display}</p>
            </div>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Days ago</span>
              <p className={cn(fonts.label, "font-medium")}>{item._enriched.days_ago}d</p>
            </div>
          </>
        )}
      </div>

      {/* Outcome */}
      {text.showSecondary && item.outcome && (
        <div className="mt-2 rounded-md bg-muted/50 px-2.5 py-1.5">
          <span className={cn(fonts.label, "text-muted-foreground")}>Outcome: </span>
          <span className={cn(fonts.label, "font-medium")}>{item.outcome}</span>
        </div>
      )}

      {item._enriched.is_emergency && (
        <div className="mt-2 rounded-md bg-red-50 px-2 py-1">
          <span className={cn(fonts.label, "text-ix-red font-medium")}>
            Emergency encounter
          </span>
        </div>
      )}
    </div>
  );
}

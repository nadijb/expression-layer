"use client";

import { cn } from "@/lib/utils";
import { User, Ruler, Weight, Heart, AlertCircle } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { PatientSummaryData } from "@/types/elements";

export function PatientSummaryCard({ data }: { data: PatientSummaryData }) {
  const { fonts, motion, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const density = useDensity();
  const ui = data._ui;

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

      {/* Badges row */}
      <div className="flex items-center gap-2 flex-wrap mb-3">
        {ui.badges.map((badge, i) => (
          <GradientBadge key={i} badge={badge} tier={gradientTier} />
        ))}
      </div>

      {/* Demographics grid */}
      <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-3 mb-3">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Age</span>
            <p className={cn(fonts.label, "font-semibold")}>{ui.age_display}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>BMI</span>
            <p className={cn(fonts.label, "font-semibold")}>
              {ui.bmi_display}
              <span className="ml-1 font-normal text-muted-foreground">
                ({data._enriched.bmi_category})
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Ruler className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Height</span>
            <p className={cn(fonts.label, "font-semibold")}>{data.height_cm} cm</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Weight className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Weight</span>
            <p className={cn(fonts.label, "font-semibold")}>{data.weight_kg} kg</p>
          </div>
        </div>
        {text.showSecondary && (
          <div className="col-span-2">
            <span className={cn(fonts.label, "text-muted-foreground")}>Gender</span>
            <p className={cn(fonts.label, "font-semibold capitalize")}>{data.gender}</p>
          </div>
        )}
      </div>

      {/* Primary conditions */}
      {data.primary_conditions.length > 0 && (
        <div className="mb-2">
          <span className={cn(fonts.label, "text-muted-foreground")}>Primary Conditions</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {data.primary_conditions.map((c) => (
              <span
                key={c}
                className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-ix-blue"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Allergies */}
      {text.showSecondary && data.allergies.length > 0 && (
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>Allergies</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {data.allergies.map((a) => (
              <span
                key={a}
                className="flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-ix-red"
              >
                <AlertCircle className="h-3 w-3" />
                {a}
              </span>
            ))}
          </div>
        </div>
      )}

      {text.showEverything && data._enriched.bmi_is_concern && (
        <div className="mt-2 rounded-md bg-amber-50 px-2 py-1.5">
          <span className={cn(fonts.label, "text-ix-amber font-medium")}>
            BMI flagged — {data._enriched.bmi_category}
          </span>
        </div>
      )}
    </div>
  );
}

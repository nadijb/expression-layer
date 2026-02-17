"use client";

import { cn } from "@/lib/utils";
import { Activity, AlertCircle, TrendingUp, TrendingDown, Minus, Shield } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { ClinicalStateData } from "@/types/elements";

function RiskDirectionIcon({ direction }: { direction: string }) {
  if (direction === "worsening") return <TrendingUp className="h-3.5 w-3.5 text-ix-red" />;
  if (direction === "improving") return <TrendingDown className="h-3.5 w-3.5 text-ix-green" />;
  return <Minus className="h-3.5 w-3.5 text-muted-foreground" />;
}

export function ClinicalStateCard({ data }: { data: ClinicalStateData }) {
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

      {/* Summary */}
      <p className={cn(fonts.base, "mb-3 leading-relaxed")}>{ui.summary}</p>

      {/* Key metrics grid */}
      <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Risk Level</span>
            <div className="flex items-center gap-1">
              <p className={cn(fonts.label, "font-semibold capitalize")}>{data.risk_level}</p>
              <RiskDirectionIcon direction={data.risk_direction} />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <div>
            <span className={cn(fonts.label, "text-muted-foreground")}>Overall State</span>
            <p className={cn(fonts.label, "font-semibold capitalize")}>{data.overall_state}</p>
          </div>
        </div>
        {text.showSecondary && (
          <>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Care Setting</span>
              <p className={cn(fonts.label, "font-medium capitalize")}>{data.care_settings}</p>
            </div>
            <div>
              <span className={cn(fonts.label, "text-muted-foreground")}>Med Adherence</span>
              <p className={cn(fonts.label, "font-medium capitalize")}>{data.medication_adherence}</p>
            </div>
          </>
        )}
      </div>

      {/* Active conditions */}
      {text.showSecondary && data.conditions_active.length > 0 && (
        <div className="mt-3">
          <span className={cn(fonts.label, "text-muted-foreground")}>Active Conditions</span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {data.conditions_active.map((c) => (
              <span
                key={c}
                className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Symptoms */}
      {text.showEverything && data.symptom_state.top_symptoms.length > 0 && (
        <div className="mt-3">
          <span className={cn(fonts.label, "text-muted-foreground")}>
            Top Symptoms ({data.symptom_state.symptom_severity})
          </span>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {data.symptom_state.top_symptoms.map((s) => (
              <span
                key={s}
                className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-medium text-ix-orange"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Acute flag */}
      {data.acute_flag && (
        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1.5">
          <AlertCircle className="h-3.5 w-3.5 text-ix-red" />
          <span className={cn(fonts.label, "text-ix-red font-semibold")}>
            Acute state flagged
          </span>
        </div>
      )}
    </div>
  );
}

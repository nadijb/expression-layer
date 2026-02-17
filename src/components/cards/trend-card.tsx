"use client";

import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { TrendItem } from "@/types/elements";

function DirectionIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "trending-down":
      return <TrendingDown className="h-4 w-4" />;
    case "trending-up":
      return <TrendingUp className="h-4 w-4" />;
    default:
      return <Minus className="h-4 w-4" />;
  }
}

/** Tiny inline sparkline SVG */
function Sparkline({ points }: { points: { value: string; flag: string }[] }) {
  if (points.length < 2) return null;
  const values = points.map((p) => parseFloat(p.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 120;
  const h = 32;
  const pad = 2;

  const xStep = (w - pad * 2) / (values.length - 1);
  const getY = (v: number) => pad + (h - pad * 2) - ((v - min) / range) * (h - pad * 2);

  const pathD = values
    .map((v, i) => `${i === 0 ? "M" : "L"} ${pad + i * xStep} ${getY(v)}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-8 w-[120px]">
      <path d={pathD} fill="none" stroke="#3311DB" strokeWidth={1.5} strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={pad + i * xStep}
          cy={getY(parseFloat(p.value))}
          r={p.flag === "high" || p.flag === "low" ? 2.5 : 1.5}
          fill={p.flag === "high" || p.flag === "low" ? "#E31A1A" : "#3311DB"}
        />
      ))}
    </svg>
  );
}

export function TrendCard({ item }: { item: TrendItem }) {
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

      {/* Top row: name + direction badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <DirectionIcon icon={ui.direction_icon} />
          <span className={cn(fonts.base, "font-semibold")}>{item.test_name}</span>
        </div>
        <GradientBadge badge={ui.direction_badge} tier={gradientTier} />
      </div>

      {/* Value trend + sparkline */}
      <div className="mb-2 flex items-center justify-between">
        <div>
          <span className={cn(fonts.label, "text-muted-foreground")}>
            {ui.oldest_display}
          </span>
          <span className="mx-2 text-muted-foreground">{"\u2192"}</span>
          <span className={cn(fonts.value)}>{ui.latest_display}</span>
        </div>
        <Sparkline points={item.points} />
      </div>

      {/* Stats */}
      {text.showSecondary && (
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-2">
          <div className="text-center">
            <span className={cn(fonts.label, "text-muted-foreground")}>Points</span>
            <p className={cn(fonts.label, "font-semibold")}>{item._enriched.data_points_count}</p>
          </div>
          <div className="text-center">
            <span className={cn(fonts.label, "text-muted-foreground")}>Direction</span>
            <p className={cn(fonts.label, "font-semibold capitalize")}>{item.trend_direction}</p>
          </div>
          <div className="text-center">
            <span className={cn(fonts.label, "text-muted-foreground")}>Latest flag</span>
            <p className={cn(fonts.label, "font-semibold capitalize")}>{item._enriched.latest_flag}</p>
          </div>
        </div>
      )}

      {/* Individual points */}
      {text.showEverything && (
        <div className={cn(fonts.label, "text-muted-foreground mt-2 space-y-0.5")}>
          {item.points.map((p) => (
            <div key={p.point_id} className="flex items-center justify-between">
              <span>{new Date(p.time).toLocaleDateString()}</span>
              <span className="font-medium text-foreground">
                {p.value} {p.unit}
                {(p.flag === "high" || p.flag === "low") && (
                  <span className="ml-1 text-ix-red">({p.flag})</span>
                )}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import type { ChatSection, ChatLabTrendItem, ChatPointBadge } from "@/types/chat";
import { getGradientClasses, type GradientTier } from "@/lib/gradients";

interface LabTrendRendererProps {
  section: ChatSection;
}

function TrendChart({
  points,
  refRange,
  tier,
}: {
  points: ChatPointBadge[];
  refRange?: string;
  tier: GradientTier;
}) {
  const values = points.map((p) => parseFloat(p.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = 0.1 * (max - min || 1);
  const yMin = min - padding;
  const yMax = max + padding;
  const range = yMax - yMin;

  const width = 500;
  const height = 160;
  const pad = { top: 12, right: 12, bottom: 28, left: 36 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  const xStep = chartW / Math.max(points.length - 1, 1);

  const getX = (i: number) => pad.left + i * xStep;
  const getY = (v: number) => pad.top + chartH - ((v - yMin) / range) * chartH;

  // Ref range lines
  let refLow: number | null = null;
  let refHigh: number | null = null;
  if (refRange) {
    const parts = refRange.split("-").map((s) => parseFloat(s.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      refLow = parts[0];
      refHigh = parts[1];
    }
  }

  const pathD = values
    .map((v, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(v)}`)
    .join(" ");

  // Area fill
  const areaD = `${pathD} L ${getX(values.length - 1)} ${pad.top + chartH} L ${getX(0)} ${pad.top + chartH} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {/* Ref range band */}
      {refLow !== null && refHigh !== null && (
        <rect
          x={pad.left}
          y={getY(refHigh)}
          width={chartW}
          height={getY(refLow) - getY(refHigh)}
          fill="rgba(22, 163, 74, 0.08)"
          rx={2}
        />
      )}

      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
        const y = pad.top + chartH * (1 - frac);
        const val = (yMin + range * frac).toFixed(1);
        return (
          <g key={frac}>
            <line
              x1={pad.left}
              y1={y}
              x2={pad.left + chartW}
              y2={y}
              stroke="rgba(0,0,0,0.06)"
              strokeDasharray="3 3"
            />
            <text
              x={pad.left - 4}
              y={y + 3}
              textAnchor="end"
              fill="rgba(0,0,0,0.35)"
              fontSize="9"
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* Area fill */}
      <path d={areaD} fill="url(#trendGradient)" opacity={0.15} />

      {/* Line */}
      <path d={pathD} fill="none" stroke="#3311DB" strokeWidth={2} strokeLinejoin="round" />

      {/* Data points */}
      {points.map((p, i) => {
        const gradient = getGradientClasses(p.color, tier);
        const isAbnormal = p.color === "#DC2626";
        return (
          <g key={i}>
            <circle
              cx={getX(i)}
              cy={getY(parseFloat(p.value))}
              r={isAbnormal ? 4 : 3}
              fill={p.color}
              className={isAbnormal ? "opacity-100" : "opacity-70"}
            />
            {/* X-axis label (show every few) */}
            {(i % Math.max(1, Math.floor(points.length / 8)) === 0 ||
              i === points.length - 1) && (
              <text
                x={getX(i)}
                y={pad.top + chartH + 16}
                textAnchor="middle"
                fill="rgba(0,0,0,0.35)"
                fontSize="8"
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Gradient definition */}
      <defs>
        <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3311DB" />
          <stop offset="100%" stopColor="#3311DB" stopOpacity={0} />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DirectionIcon({ direction }: { direction: string }) {
  if (direction.includes("worsening") || direction.includes("up")) {
    return <TrendingUp className="h-4 w-4" />;
  }
  if (direction.includes("improving") || direction.includes("down")) {
    return <TrendingDown className="h-4 w-4" />;
  }
  return <Minus className="h-4 w-4" />;
}

export function LabTrendRenderer({ section }: LabTrendRendererProps) {
  const { fonts, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const items = section.data as ChatLabTrendItem[];
  const ui = section._section_ui;

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
        </div>
      )}
      {items.map((item, idx) => (
        <div key={idx} className="glass-card overflow-hidden rounded-lg p-3">
          {/* Header */}
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={cn(fonts.base, "font-semibold")}>
                {item._ui.test_name_display}
              </span>
              <GradientBadge badge={item._ui.direction_badge} tier={gradientTier} />
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <DirectionIcon direction={item._enriched.trend_direction} />
              <span className={cn(fonts.label)}>
                Latest: {item._ui.latest_display}
              </span>
            </div>
          </div>

          {/* Stats row */}
          {text.showSecondary && (
            <div className="mb-2 flex gap-3 text-xs text-muted-foreground">
              <span>Range: {item._ui.range_display}</span>
              <span>{item._ui.ref_range_display}</span>
              <span>{item._enriched.abnormal_count} abnormal</span>
            </div>
          )}

          {/* Chart */}
          <div className="rounded-md bg-background/30 p-2">
            <TrendChart
              points={item._ui.point_badges}
              refRange={item._enriched.ref_range}
              tier={gradientTier}
            />
          </div>

          {/* Summary */}
          {text.showEverything && item.summary && (
            <p className={cn(fonts.label, "mt-2 text-muted-foreground")}>
              {item.summary}
            </p>
          )}

          {/* Clinical context */}
          {text.showEverything && item._enriched.clinical_context && (
            <p className={cn(fonts.label, "mt-1 text-muted-foreground/70")}>
              {item._enriched.clinical_context}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

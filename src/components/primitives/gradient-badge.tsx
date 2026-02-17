"use client";

import { cn } from "@/lib/utils";
import { getGradientClasses, getOpacity, type GradientTier } from "@/lib/gradients";
import type { UIBadge } from "@/types/elements";

interface GradientBadgeProps {
  badge: UIBadge;
  tier?: GradientTier;
  intensity?: "low" | "medium" | "high";
  className?: string;
}

export function GradientBadge({
  badge,
  tier = "moderate",
  intensity = "medium",
  className,
}: GradientBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium text-white",
        getGradientClasses(badge.color, tier),
        getOpacity(intensity),
        className
      )}
    >
      {badge.text}
    </span>
  );
}

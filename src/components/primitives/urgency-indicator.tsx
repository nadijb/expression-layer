"use client";

import { cn } from "@/lib/utils";
import { getGradientClasses, type GradientTier } from "@/lib/gradients";

interface UrgencyIndicatorProps {
  color: string;
  tier?: GradientTier;
  className?: string;
}

export function UrgencyIndicator({
  color,
  tier = "moderate",
  className,
}: UrgencyIndicatorProps) {
  return (
    <div
      className={cn(
        "absolute left-0 top-0 bottom-0 w-1 rounded-l-md",
        getGradientClasses(color, tier),
        className
      )}
    />
  );
}

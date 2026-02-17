"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useDensity } from "@/hooks/use-density";
import { getBorderClass } from "@/lib/gradients";
import { SectionIcon } from "@/components/primitives/section-icon";
import type { SectionUI, SectionMeta, SectionKey } from "@/types/elements";

interface SectionContainerProps {
  sectionKey: SectionKey;
  sectionUI: SectionUI;
  sectionMeta: SectionMeta;
  children: ReactNode;
}

export function SectionContainer({
  sectionUI,
  sectionMeta,
  children,
}: SectionContainerProps) {
  const { fonts, motion, contrast, opacity } = useAccessibility();
  const density = useDensity();

  const borderColor = getBorderClass(sectionUI.urgency_color);

  return (
    <div
      className={cn(
        "glass-card rounded-lg overflow-hidden",
        contrast.border,
        contrast.shadow,
        borderColor,
        "border-l-4",
        opacity,
        motion
      )}
    >
      {/* Section header */}
      <div
        className={cn(
          "flex items-center justify-between",
          density.cardPadding,
          "pb-2 border-b border-border"
        )}
      >
        <div className="flex items-center gap-2">
          <SectionIcon icon={sectionUI.icon} className="text-muted-foreground" />
          <h2 className={cn(fonts.heading, "font-semibold")}>{sectionUI.label}</h2>
        </div>
        {sectionMeta.item_count != null && (
          <span className={cn(fonts.label, "text-muted-foreground rounded-full bg-muted px-2 py-0.5")}>
            {sectionMeta.item_count} {sectionMeta.item_count === 1 ? "item" : "items"}
          </span>
        )}
      </div>

      {/* Section content */}
      <div className={cn(density.cardPadding, "pt-3")}>{children}</div>
    </div>
  );
}

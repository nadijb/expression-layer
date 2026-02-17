"use client";

import { cn } from "@/lib/utils";
import { FlaskConical } from "lucide-react";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import type { ChatSection, ChatLabResultItem } from "@/types/chat";

interface LabResultRendererProps {
  section: ChatSection;
}

export function LabResultRenderer({ section }: LabResultRendererProps) {
  const { fonts, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const items = section.data as ChatLabResultItem[];
  const ui = section._section_ui;

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <FlaskConical className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
        </div>
      )}
      {items.map((item) => (
        <div
          key={item.lab_id}
          className="relative glass-card overflow-hidden rounded-lg p-3 pl-4"
        >
          <UrgencyIndicator color={item._ui.urgency_color} tier={gradientTier} />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className={cn(fonts.base, "font-semibold")}>
                {item._ui.test_name_display}
              </p>
              <p className={cn(fonts.value, "font-mono text-foreground")}>
                {item._ui.value_display}
              </p>
              {text.showSecondary && (
                <p className={cn(fonts.label, "text-muted-foreground")}>
                  {item._ui.ref_range_display}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              <GradientBadge badge={item._ui.flag_badge} tier={gradientTier} />
              <span className={cn(fonts.label, "text-muted-foreground")}>
                {item._ui.collected_display}
              </span>
              {text.showLabels && (
                <span className={cn(fonts.label, "text-muted-foreground")}>
                  {item._ui.status_display}
                </span>
              )}
            </div>
          </div>
          {text.showEverything && item._enriched.clinical_context && (
            <p className={cn(fonts.label, "mt-2 text-muted-foreground")}>
              {item._enriched.clinical_context}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

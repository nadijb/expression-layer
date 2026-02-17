"use client";

import { cn } from "@/lib/utils";
import { Stethoscope, User } from "lucide-react";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import type { ChatSection, ChatDoctorAvailabilityItem } from "@/types/chat";

interface DoctorAvailabilityRendererProps {
  section: ChatSection;
}

export function DoctorAvailabilityRenderer({
  section,
}: DoctorAvailabilityRendererProps) {
  const { fonts, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const items = section.data as ChatDoctorAvailabilityItem[];
  const ui = section._section_ui;

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <Stethoscope className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
        </div>
      )}
      {items.map((item) => (
        <div
          key={item.doctor_id}
          className="glass-card overflow-hidden rounded-lg p-3"
        >
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: `${item._ui.role_color}20` }}
            >
              <User className="h-5 w-5" style={{ color: item._ui.role_color }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className={cn(fonts.base, "font-semibold")}>
                  {item._ui.name_display}
                </p>
                <GradientBadge badge={item._ui.role_badge} tier={gradientTier} />
              </div>
              {text.showSecondary && (
                <p className={cn(fonts.label, "text-muted-foreground")}>
                  {item._ui.specialty_display}
                </p>
              )}
              {!item._enriched.is_care_team_member && text.showLabels && (
                <span className="mt-1 inline-block rounded-full bg-muted/40 px-2 py-0.5 text-xs text-muted-foreground">
                  Not on your care team
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

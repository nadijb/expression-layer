"use client";

import { cn } from "@/lib/utils";
import { Star, Phone, Mail, User } from "lucide-react";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import { useDensity } from "@/hooks/use-density";
import { UrgencyIndicator } from "@/components/primitives/urgency-indicator";
import type { CareTeamItem } from "@/types/elements";

export function CareTeamCard({ item }: { item: CareTeamItem }) {
  const { fonts, motion, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const density = useDensity();
  const ui = item._ui;

  const isEmail = item.contact.includes("@");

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

      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
          ui.is_primary ? "bg-amber-50" : "bg-muted"
        )}>
          {ui.is_primary ? (
            <Star className="h-5 w-5 text-amber-500 fill-amber-400" />
          ) : (
            <User className="h-5 w-5 text-muted-foreground" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          {/* Name + primary indicator */}
          <div className="flex items-center gap-2 mb-0.5">
            <span className={cn(fonts.base, "font-semibold")}>{item.name}</span>
            {ui.is_primary && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                Primary
              </span>
            )}
          </div>

          {/* Role */}
          <p className={cn(fonts.label, "text-muted-foreground mb-1")}>
            {ui.role_display}
          </p>

          {/* Detail grid */}
          {text.showSecondary && (
            <div className="flex flex-col gap-1 mt-1.5">
              <div className="flex items-center gap-2">
                <span className={cn(fonts.label, "text-muted-foreground")}>Organization</span>
                <span className={cn(fonts.label, "font-medium")}>{item.org}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {isEmail ? (
                  <Mail className="h-3 w-3 text-muted-foreground" />
                ) : (
                  <Phone className="h-3 w-3 text-muted-foreground" />
                )}
                <span className={cn(fonts.label, "text-ix-blue")}>{ui.contact_display}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

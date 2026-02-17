"use client";

import { cn } from "@/lib/utils";
import { Phone, MessageCircle, User } from "lucide-react";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { useAccessibility } from "@/hooks/use-accessibility";
import { useTextTolerance } from "@/hooks/use-text-tolerance";
import type { ChatSection, ChatCareTeamContactItem, ChatActionButton } from "@/types/chat";

interface CareTeamRendererProps {
  section: ChatSection;
}

function ActionIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "phone":
      return <Phone className="h-3.5 w-3.5" />;
    case "message-circle":
      return <MessageCircle className="h-3.5 w-3.5" />;
    default:
      return <MessageCircle className="h-3.5 w-3.5" />;
  }
}

function ActionButton({ button }: { button: ChatActionButton }) {
  return (
    <button
      className={cn(
        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
        "bg-muted/50 text-foreground transition-colors hover:bg-muted",
      )}
    >
      <ActionIcon icon={button.icon} />
      {button.label}
    </button>
  );
}

export function CareTeamRenderer({ section }: CareTeamRendererProps) {
  const { fonts, gradientTier } = useAccessibility();
  const text = useTextTolerance();
  const items = section.data as ChatCareTeamContactItem[];
  const ui = section._section_ui;

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
        </div>
      )}
      {items.map((item) => (
        <div
          key={item.member_id}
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
              {/* Contact reason suggestions */}
              {text.showEverything &&
                item._enriched.contact_reason_suggestions && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item._enriched.contact_reason_suggestions.map((reason) => (
                      <span
                        key={reason}
                        className="rounded-full bg-muted/40 px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                )}
              {/* Action buttons */}
              {item._ui.action_buttons && item._ui.action_buttons.length > 0 && (
                <div className="mt-3 flex gap-2">
                  {item._ui.action_buttons.map((btn) => (
                    <ActionButton key={btn.action} button={btn} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

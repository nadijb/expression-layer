"use client";

import { cn } from "@/lib/utils";
import { ClipboardCheck, Check, Circle } from "lucide-react";
import { GradientBadge } from "@/components/primitives/gradient-badge";
import { useAccessibility } from "@/hooks/use-accessibility";
import type { ChatSection, ChatPreBookingItem } from "@/types/chat";

interface PreBookingRendererProps {
  section: ChatSection;
}

export function PreBookingRenderer({ section }: PreBookingRendererProps) {
  const { fonts, gradientTier } = useAccessibility();
  const items = section.data as ChatPreBookingItem[];
  const ui = section._section_ui;
  const meta = section._section_meta;

  const completedCount = meta?.completed_count ?? items.filter((i) => i.checked).length;
  const totalCount = meta?.item_count ?? items.length;
  const isReady = meta?.is_ready ?? items.every((i) => i.checked);

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
          <span className="text-xs text-muted-foreground/60">
            {completedCount}/{totalCount} complete
          </span>
        </div>
      )}
      <div className="glass-card overflow-hidden rounded-lg p-3">
        {/* Progress bar */}
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isReady ? "bg-ix-green" : "bg-ix-amber",
            )}
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>

        {/* Checklist items */}
        <div className="flex flex-col gap-2">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                {item.checked ? (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-ix-green/20">
                    <Check className="h-3 w-3 text-ix-green" />
                  </div>
                ) : (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted">
                    <Circle className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
                <span
                  className={cn(
                    fonts.base,
                    "text-sm",
                    item.checked && "text-muted-foreground line-through",
                  )}
                >
                  {item.label}
                </span>
              </div>
              <GradientBadge badge={item._ui.status_badge} tier={gradientTier} />
            </div>
          ))}
        </div>

        {/* Acknowledgment text */}
        {ui?.acknowledgment_text && (
          <div className="mt-3 border-t border-border pt-3">
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                disabled={!isReady}
                className="h-3.5 w-3.5 rounded border-border"
              />
              {ui.acknowledgment_text}
            </label>
          </div>
        )}
      </div>
    </div>
  );
}

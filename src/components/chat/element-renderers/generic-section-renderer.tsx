"use client";

import { cn } from "@/lib/utils";
import { useAccessibility } from "@/hooks/use-accessibility";
import { SectionIcon } from "@/components/primitives/section-icon";
import type { ChatSection } from "@/types/chat";

interface GenericSectionRendererProps {
  sectionKey: string;
  section: ChatSection;
}

export function GenericSectionRenderer({
  sectionKey,
  section,
}: GenericSectionRendererProps) {
  const { fonts } = useAccessibility();
  const ui = section._section_ui;

  // For arrays, render each item as a simple card
  const data = section.data;

  return (
    <div className="flex flex-col gap-2">
      {ui && (
        <div className="flex items-center gap-2 px-1">
          <SectionIcon icon={ui.icon} className="h-4 w-4 text-muted-foreground" />
          <span className={cn(fonts.label, "font-medium text-muted-foreground")}>
            {ui.label}
          </span>
        </div>
      )}
      <div className="glass-card overflow-hidden rounded-lg p-3">
        {typeof data === "string" ? (
          <p className={cn(fonts.base, "text-foreground")}>{data}</p>
        ) : Array.isArray(data) ? (
          <div className="flex flex-col gap-2">
            {data.map((item, idx) => (
              <div key={idx} className="rounded-md bg-muted/20 p-2 text-sm text-foreground">
                {/* Try to render meaningful fields */}
                {item._ui?.name_display && <p className="font-medium">{item._ui.name_display}</p>}
                {item._ui?.test_name_display && <p className="font-medium">{item._ui.test_name_display}</p>}
                {item._ui?.value_display && <p className="text-muted-foreground">{item._ui.value_display}</p>}
                {item.label && <p>{item.label}</p>}
                {!item._ui && !item.label && (
                  <pre className="text-xs text-muted-foreground">
                    {JSON.stringify(item, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>
        ) : data && typeof data === "object" ? (
          <pre className="text-xs text-muted-foreground">
            {JSON.stringify(data, null, 2)}
          </pre>
        ) : null}
      </div>
    </div>
  );
}

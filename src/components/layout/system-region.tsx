"use client";

import { useIxStore } from "@/hooks/use-ix-store";
import { useDensity } from "@/hooks/use-density";
import { SectionContainer } from "@/components/sections/section-container";
import { sectionRegistry } from "@/lib/section-registry";
import { cn } from "@/lib/utils";

export function SystemRegion() {
  const elements = useIxStore((s) => s.elements);
  const density = useDensity();

  if (!elements) return null;

  const { section_order } = elements._meta;

  return (
    <div className={cn("h-full overflow-y-auto", density.padding)}>
      <div className={cn("grid grid-cols-1 md:grid-cols-2", density.gap)}>
        {section_order.map((key) => {
          const section = elements.sections[key];
          if (!section) return null;

          const Component = sectionRegistry[key];
          if (!Component) return null;

          return (
            <SectionContainer
              key={key}
              sectionKey={key}
              sectionUI={section._section_ui}
              sectionMeta={section._section_meta}
            >
              <Component data={section.data} />
            </SectionContainer>
          );
        })}
      </div>
    </div>
  );
}

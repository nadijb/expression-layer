"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { VitalCard } from "@/components/cards/vital-card";
import type { VitalItem } from "@/types/elements";

export function VitalsSection({ data }: { data: VitalItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <VitalCard key={item.obs_id} item={item} />
      ))}
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { EncounterCard } from "@/components/cards/encounter-card";
import type { EncounterItem } from "@/types/elements";

export function EncountersSection({ data }: { data: EncounterItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <EncounterCard key={item.encounter_id} item={item} />
      ))}
    </div>
  );
}

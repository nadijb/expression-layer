"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { MedicationCard } from "@/components/cards/medication-card";
import type { MedicationItem } from "@/types/elements";

export function MedicationsSection({ data }: { data: MedicationItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <MedicationCard key={item.med_id} item={item} />
      ))}
    </div>
  );
}

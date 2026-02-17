"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { SymptomCard } from "@/components/cards/symptom-card";
import type { SymptomItem } from "@/types/elements";

export function SymptomsSection({ data }: { data: SymptomItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <SymptomCard key={item.symptom_id} item={item} />
      ))}
    </div>
  );
}

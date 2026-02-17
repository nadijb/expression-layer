"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { DiagnosisCard } from "@/components/cards/diagnosis-card";
import type { DiagnosisItem } from "@/types/elements";

export function DiagnosesSection({ data }: { data: DiagnosisItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <DiagnosisCard key={item.dx_id} item={item} />
      ))}
    </div>
  );
}

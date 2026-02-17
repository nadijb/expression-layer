"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { LabResultCard } from "@/components/cards/lab-result-card";
import type { LabResultItem } from "@/types/elements";

export function LabResultsSection({ data }: { data: LabResultItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <LabResultCard key={item.lab_id} item={item} />
      ))}
    </div>
  );
}

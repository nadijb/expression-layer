"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { TrendCard } from "@/components/cards/trend-card";
import type { TrendItem } from "@/types/elements";

export function TrendsSection({ data }: { data: TrendItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <TrendCard key={item.trend_id} item={item} />
      ))}
    </div>
  );
}

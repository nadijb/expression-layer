"use client";

import { cn } from "@/lib/utils";
import { useDensity } from "@/hooks/use-density";
import { useProfile } from "@/hooks/use-profile";
import { getLayoutColumns } from "@/lib/profile-helpers";
import { CareTeamCard } from "@/components/cards/care-team-card";
import type { CareTeamItem } from "@/types/elements";

export function CareTeamSection({ data }: { data: CareTeamItem[] }) {
  const density = useDensity();
  const profile = useProfile();
  const cols = getLayoutColumns(profile.presentation.layout_appetite);

  return (
    <div className={cn("grid", cols, density.gap)}>
      {data.map((item) => (
        <CareTeamCard key={item.care_team_id} item={item} />
      ))}
    </div>
  );
}

"use client";

import { ClinicalStateCard } from "@/components/cards/clinical-state-card";
import type { ClinicalStateData } from "@/types/elements";

export function ClinicalStateSection({ data }: { data: ClinicalStateData }) {
  return <ClinicalStateCard data={data} />;
}

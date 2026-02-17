"use client";

import { PatientSummaryCard } from "@/components/cards/patient-summary-card";
import type { PatientSummaryData } from "@/types/elements";

export function PatientSummarySection({ data }: { data: PatientSummaryData }) {
  return <PatientSummaryCard data={data} />;
}

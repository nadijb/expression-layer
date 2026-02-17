import type { ComponentType } from "react";
import type { SectionKey } from "@/types/elements";
import { VitalsSection } from "@/components/sections/vitals-section";
import { MedicationsSection } from "@/components/sections/medications-section";
import { LabResultsSection } from "@/components/sections/lab-results-section";
import { DiagnosesSection } from "@/components/sections/diagnoses-section";
import { SymptomsSection } from "@/components/sections/symptoms-section";
import { ClinicalStateSection } from "@/components/sections/clinical-state-section";
import { PatientSummarySection } from "@/components/sections/patient-summary-section";
import { EncountersSection } from "@/components/sections/encounters-section";
import { TrendsSection } from "@/components/sections/trends-section";
import { CareTeamSection } from "@/components/sections/care-team-section";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sectionRegistry: Record<SectionKey, ComponentType<{ data: any }>> = {
  vitals: VitalsSection,
  active_medications: MedicationsSection,
  lab_results: LabResultsSection,
  diagnoses: DiagnosesSection,
  symptoms: SymptomsSection,
  clinical_state: ClinicalStateSection,
  patient_summary: PatientSummarySection,
  encounters: EncountersSection,
  trends: TrendsSection,
  care_team: CareTeamSection,
};

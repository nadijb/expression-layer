// Badge shared across many items
export interface UIBadge {
  text: string;
  color: string;
}

// --- Vitals ---
export interface VitalItem {
  obs_id: string;
  user_id: number;
  type: string;
  value: string;
  unit: string;
  time: string;
  source: string;
  interpretation: string;
  _enriched: {
    urgency_score: number;
    is_abnormal: boolean;
    days_ago: number;
    recency: string;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    type_display: string;
    value_display: string;
    recency_display: string;
    interpretation_badge: UIBadge;
  };
}

// --- Medications ---
export interface MedicationItem {
  med_id: string;
  user_id: number;
  name: string;
  dose: string;
  route: string;
  frequency: string;
  start_date: string;
  end_date: string | null;
  adherence_estimate: string;
  prescriber: string;
  _enriched: {
    urgency_score: number;
    adherence_concern: boolean;
    days_on_medication: number;
    is_ongoing: boolean;
    is_recently_started: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    dose_display: string;
    duration_display: string;
    adherence_badge: UIBadge;
  };
}

// --- Lab Results ---
export interface LabResultItem {
  lab_id: string;
  user_id: number;
  test_name: string;
  code_system: string | null;
  code: string;
  value: string;
  unit: string;
  ref_range: string | null;
  flag: string;
  collected_time: string;
  reported_time: string | null;
  status: string;
  source: string | null;
  _enriched: {
    urgency_score: number;
    is_abnormal: boolean;
    is_final: boolean;
    days_since_collected: number;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    value_display: string;
    collected_display: string;
    status_display: string;
    flag_badge: UIBadge;
  };
}

// --- Diagnoses ---
export interface DiagnosisItem {
  dx_id: string;
  user_id: number;
  name: string;
  code_system: string;
  code: string;
  status: string;
  onset_date: string;
  last_updated: string;
  confidence: string;
  source: string;
  _enriched: {
    urgency_score: number;
    is_active: boolean;
    days_since_onset: number;
    days_since_updated: number;
    needs_review: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    status_badge: UIBadge;
    confidence_badge?: UIBadge;
    onset_display: string;
    code_display: string;
  };
}

// --- Symptoms ---
export interface SymptomItem {
  symptom_id: string;
  user_id: number;
  name: string;
  severity: string;
  onset_time: string;
  last_reported: string;
  source: string;
  _enriched: {
    urgency_score: number;
    days_since_onset: number;
    days_since_reported: number;
    is_recent: boolean;
    is_patient_reported: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    onset_display: string;
    reported_display: string;
    severity_badge: UIBadge;
    source_badge?: UIBadge;
  };
}

// --- Clinical State (single object, not array) ---
export interface ClinicalStateData {
  care_settings: string;
  overall_state: string;
  risk_level: string;
  risk_direction: string;
  acute_flag: boolean;
  conditions_active: string[];
  medication_adherence: string;
  symptom_state: {
    symptoms_present: string;
    top_symptoms: string[];
    symptom_severity: string;
  };
  _enriched: {
    urgency_score: number;
    is_acute: boolean;
    active_condition_count: number;
    has_symptoms: boolean;
    adherence_is_concern: boolean;
    risk_is_elevated: boolean;
    risk_is_worsening: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    badges: UIBadge[];
    summary: string;
  };
}

// --- Patient Summary (single object, not array) ---
export interface PatientSummaryData {
  age: number;
  gender: string;
  height_cm: number;
  weight_kg: number;
  bmi: number;
  primary_conditions: string[];
  allergies: string[];
  _enriched: {
    urgency_score: number;
    bmi_category: string;
    bmi_is_concern: boolean;
    allergy_count: number;
    has_allergies: boolean;
    age_group: string;
    condition_count: number;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    badges: UIBadge[];
    age_display: string;
    bmi_display: string;
  };
}

// --- Encounters ---
export interface EncounterItem {
  encounter_id: string;
  user_id: number;
  type: string;
  start_time: string;
  end_time: string;
  reason: string;
  outcome: string;
  provider: string;
  _enriched: {
    urgency_score: number;
    days_ago: number;
    duration_minutes: number;
    is_recent: boolean;
    is_emergency: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    visit_type_display: string;
    when_display: string;
    duration_display: string;
  };
}

// --- Trends ---
export interface TrendPoint {
  point_id: number;
  trend_id: number;
  time: string;
  value: string;
  unit: string;
  flag: string;
}

export interface TrendItem {
  trend_id: number;
  user_id: number;
  test_name: string;
  code: string;
  trend_direction: string;
  points: TrendPoint[];
  _enriched: {
    urgency_score: number;
    is_concerning: boolean;
    data_points_count: number;
    latest_value: string;
    latest_unit: string;
    latest_flag: string;
    oldest_value: string;
    oldest_unit: string;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    direction_icon: string;
    latest_display: string;
    oldest_display: string;
    direction_badge: UIBadge;
  };
}

// --- Care Team ---
export interface CareTeamItem {
  care_team_id: number;
  user_id: number;
  role: string;
  name: string;
  org: string;
  contact: string;
  _enriched: {
    urgency_score: number;
    is_primary: boolean;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    role_display: string;
    contact_display: string;
    is_primary: boolean;
  };
}

// --- Section UI ---
export interface SectionUI {
  label: string;
  icon: string;
  urgency_color: string;
}

export interface SectionMeta {
  max_urgency: number;
  urgency_label: string;
  item_count: number;
  concern_count: number;
  has_concerns: boolean;
}

// --- Section Types ---
export interface Section<T> {
  _section_meta: SectionMeta;
  data: T;
  _section_ui: SectionUI;
}

export type SectionKey =
  | "vitals"
  | "active_medications"
  | "lab_results"
  | "diagnoses"
  | "symptoms"
  | "clinical_state"
  | "patient_summary"
  | "encounters"
  | "trends"
  | "care_team";

// --- Section Detail (from _meta) ---
export interface SectionDetail {
  key: SectionKey;
  max_urgency: number;
  urgency_label: string;
  item_count: number;
  concern_count: number;
  has_concerns: boolean;
}

// --- Elements Meta ---
export interface ElementsMeta {
  generated_at: string;
  overall_urgency_score: number;
  overall_urgency_label: string;
  section_order: SectionKey[];
  section_details: SectionDetail[];
  total_entities: number;
  validation: {
    sections_found: string[];
    sections_missing: string[];
    entity_counts: Record<string, number>;
  };
  _ui: {
    overall_urgency_color: string;
  };
}

// --- Sections Map ---
export interface Sections {
  vitals: Section<VitalItem[]>;
  active_medications: Section<MedicationItem[]>;
  lab_results: Section<LabResultItem[]>;
  diagnoses: Section<DiagnosisItem[]>;
  symptoms: Section<SymptomItem[]>;
  clinical_state: Section<ClinicalStateData>;
  patient_summary: Section<PatientSummaryData>;
  encounters: Section<EncounterItem[]>;
  trends: Section<TrendItem[]>;
  care_team: Section<CareTeamItem[]>;
}

export interface Elements {
  _meta: ElementsMeta;
  sections: Sections;
}

import type { Profile } from "./profile";

// ── Chat request ──────────────────────────────────────────────

export interface ChatRequest {
  event_id: string;
  source: "user";
  name: "chat";
  payload: {
    user: { id: number };
    session: {
      id: string;
      message: string;
    };
  };
}

// ── Chat response elements ────────────────────────────────────

export interface ChatSectionMeta {
  max_urgency?: number;
  urgency_label?: string;
  item_count?: number;
  concern_count?: number;
  has_concerns?: boolean;
  available_count?: number;
  completed_count?: number;
  pending_count?: number;
  is_ready?: boolean;
}

export interface ChatSectionUI {
  label: string;
  icon: string;
  urgency_color?: string;
  acknowledgment_text?: string;
}

export interface ChatSection {
  _section_meta?: ChatSectionMeta;
  _section_ui?: ChatSectionUI;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}

export interface ChatElementsMeta {
  type: "text" | "component";
  component_id?: string;
  generated_at?: string;
  overall_urgency_score?: number;
  overall_urgency_label?: string;
  section_order?: string[];
  section_details?: Array<{
    key: string;
    max_urgency?: number;
    urgency_label?: string;
    item_count?: number;
    concern_count?: number;
    has_concerns?: boolean;
  }>;
  total_entities?: number;
  _ui?: {
    overall_urgency_color?: string;
  };
}

export interface ChatElements {
  _meta: ChatElementsMeta;
  sections: Record<string, ChatSection>;
}

export interface ChatResponse {
  status: string;
  data: {
    profile: Profile;
    elements: ChatElements;
  };
}

// ── Chat message model ────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  timestamp: number;
  text?: string;
  elements?: ChatElements;
  isLoading?: boolean;
}

// ── Chat-specific data types ──────────────────────────────────

export interface UIBadge {
  text: string;
  color: string;
}

// Lab result view item (same shape as system LabResultItem)
export interface ChatLabResultItem {
  lab_id: string;
  user_id: number;
  test_name: string;
  code_system?: string;
  code?: string;
  value: string;
  unit: string;
  ref_range: string;
  flag: string;
  collected_time: string;
  reported_time?: string | null;
  status: string;
  source?: string | null;
  _enriched: {
    urgency_score: number;
    is_abnormal: boolean;
    is_final: boolean;
    days_since_collected: number;
    clinical_context: string;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    section_label: string;
    section_icon: string;
    value_display: string;
    collected_display: string;
    status_display: string;
    ref_range_display: string;
    flag_badge: UIBadge;
    test_name_display: string;
  };
}

// Lab trend view item
export interface ChatTrendPoint {
  value: string;
  label: string;
}

export interface ChatPointBadge {
  label: string;
  value: string;
  color: string;
}

export interface ChatLabTrendItem {
  test_name: string;
  summary: string;
  points: ChatTrendPoint[];
  _enriched: {
    urgency_score: number;
    data_points_count: number;
    latest_value: number;
    oldest_value: number;
    min_value: number;
    max_value: number;
    mean_value: number;
    trend_direction: string;
    ref_range: string;
    abnormal_count: number;
    latest_is_abnormal: boolean;
    clinical_context: string;
  };
  _ui: {
    urgency_score: number;
    urgency_label: string;
    urgency_color: string;
    display_priority: number;
    section_label: string;
    section_icon: string;
    test_name_display: string;
    latest_display: string;
    range_display: string;
    ref_range_display: string;
    direction_icon: string;
    direction_badge: UIBadge;
    point_badges: ChatPointBadge[];
  };
}

// Contact care team item
export interface ChatActionButton {
  label: string;
  action: string;
  icon: string;
}

export interface ChatCareTeamContactItem {
  member_id: string;
  user_id: number;
  name: string;
  role: string;
  specialty: string;
  _enriched: {
    has_specialty: boolean;
    contact_reason_suggestions?: string[];
  };
  _ui: {
    role_color: string;
    name_display: string;
    role_badge: UIBadge;
    specialty_display: string;
    action_buttons?: ChatActionButton[];
  };
}

// Doctor availability item
export interface ChatDoctorAvailabilityItem {
  doctor_id: string;
  user_id: number;
  name: string;
  role: string;
  specialty: string;
  _enriched: {
    is_care_team_member: boolean;
  };
  _ui: {
    role_color: string;
    name_display: string;
    role_badge: UIBadge;
    specialty_display: string;
  };
}

// Pre-booking requirement item
export interface ChatPreBookingItem {
  label: string;
  checked: boolean;
  _enriched: {
    is_pending: boolean;
    is_blocking: boolean;
  };
  _ui: {
    status_badge: UIBadge;
  };
}

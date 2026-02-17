export interface AccessibilityNeeds {
  large_text: boolean;
  reduced_motion: boolean;
  high_contrast: boolean;
}

export interface UserProfile {
  user_id: string;
  role: "patient" | "provider" | "nurse" | "caregiver" | "admin";
  persona_type:
    | "cautious"
    | "proactive"
    | "overwhelmed"
    | "minimalist"
    | "data_driven"
    | "clinician_like"
    | "unknown";
  health_literacy_level: "low" | "medium" | "high";
  language_style: "simple" | "standard" | "clinical";
  accessibility_needs: AccessibilityNeeds;
}

export interface Presentation {
  density_preference: "minimal" | "standard" | "dense";
  layout_appetite: "compact" | "balanced" | "spacious";
  visual_bias: "low" | "medium" | "high";
  text_tolerance: "short" | "medium" | "long";
  default_representation:
    | "narrative"
    | "metrics"
    | "trends"
    | "list"
    | "mixed";
  risk_visual_intensity: "soft" | "standard" | "strong";
  color_intensity: "low" | "medium" | "high";
  content_ordering: "actions_first" | "balanced" | "insights_first";
}

export interface GuidanceStyle {
  guidance_level: "suggestive" | "balanced" | "directive";
  authority_tone: "soft" | "neutral" | "clinical" | "firm";
  explainability_expectation: "low" | "medium" | "high";
  avoid_alarmist_language: boolean;
  motivational_style: "reassuring" | "coach_like" | "neutral" | "strict";
}

export interface InteractionBlueprint {
  prefers_inline_actions: boolean;
  prefers_stepwise_flows: boolean;
  auto_expand_critical_elements: boolean;
  notification_tolerance: "low" | "medium" | "high";
  default_element_mode: "summary" | "expanded" | "details";
}

export interface LearnedAdaptations {
  last_updated: string;
  derived_from_ixb_window_days: number;
  adaptation_strength: "light" | "medium" | "strong";
}

export interface Profile {
  user_profile: UserProfile;
  presentation: Presentation;
  guidance_style: GuidanceStyle;
  interaction_blueprint: InteractionBlueprint;
  learned_adaptations: LearnedAdaptations;
}

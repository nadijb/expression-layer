/**
 * Gradient system: maps API hex colors to Tailwind gradient classes.
 * Intensity is modulated by profile settings.
 */

export type GradientTier = "soft" | "moderate" | "vivid";

interface GradientConfig {
  soft: string;
  moderate: string;
  vivid: string;
  border: string;
  bg: string;
}

const GRADIENT_MAP: Record<string, GradientConfig> = {
  "#DC2626": {
    soft: "from-rose-500 via-pink-500 to-red-500",
    moderate: "from-rose-600 via-red-500 to-pink-500",
    vivid: "from-rose-700 via-red-600 to-pink-600",
    border: "border-rose-600",
    bg: "bg-rose-600",
  },
  "#EA580C": {
    soft: "from-orange-500 via-amber-400 to-yellow-400",
    moderate: "from-orange-600 via-amber-500 to-yellow-400",
    vivid: "from-orange-700 via-amber-600 to-yellow-500",
    border: "border-orange-600",
    bg: "bg-orange-600",
  },
  "#D97706": {
    soft: "from-amber-500 via-yellow-400 to-orange-400",
    moderate: "from-amber-600 via-yellow-500 to-orange-400",
    vivid: "from-amber-700 via-yellow-600 to-orange-500",
    border: "border-amber-600",
    bg: "bg-amber-600",
  },
  "#2563EB": {
    soft: "from-violet-500 via-indigo-400 to-blue-400",
    moderate: "from-violet-600 via-indigo-500 to-blue-500",
    vivid: "from-violet-700 via-indigo-600 to-blue-600",
    border: "border-indigo-600",
    bg: "bg-indigo-600",
  },
  "#16A34A": {
    soft: "from-emerald-500 via-teal-400 to-cyan-400",
    moderate: "from-emerald-600 via-teal-500 to-cyan-400",
    vivid: "from-emerald-700 via-teal-600 to-cyan-500",
    border: "border-emerald-600",
    bg: "bg-emerald-600",
  },
  "#6B7280": {
    soft: "from-slate-500 via-indigo-400 to-violet-400",
    moderate: "from-slate-600 via-indigo-500 to-violet-400",
    vivid: "from-slate-700 via-indigo-600 to-violet-500",
    border: "border-slate-500",
    bg: "bg-slate-500",
  },
};

const DEFAULT_CONFIG: GradientConfig = GRADIENT_MAP["#6B7280"];

export function getGradientConfig(hex: string): GradientConfig {
  return GRADIENT_MAP[hex.toUpperCase()] ?? DEFAULT_CONFIG;
}

export function getGradientClasses(
  hex: string,
  tier: GradientTier = "moderate"
): string {
  const config = getGradientConfig(hex);
  return `bg-gradient-to-r ${config[tier]}`;
}

export function getBorderClass(hex: string): string {
  return getGradientConfig(hex).border;
}

export function getBgClass(hex: string): string {
  return getGradientConfig(hex).bg;
}

export function getOpacity(intensity: "low" | "medium" | "high"): string {
  switch (intensity) {
    case "low":
      return "opacity-60";
    case "medium":
      return "opacity-80";
    case "high":
      return "opacity-100";
  }
}

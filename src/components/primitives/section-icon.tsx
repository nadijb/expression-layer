"use client";

import {
  HeartPulse,
  Pill,
  FlaskConical,
  ClipboardList,
  ClipboardCheck,
  AlertTriangle,
  Activity,
  User,
  Calendar,
  TrendingUp,
  Users,
  Phone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  "heart-pulse": HeartPulse,
  pill: Pill,
  "flask-conical": FlaskConical,
  clipboard: ClipboardList,
  "clipboard-check": ClipboardCheck,
  "alert-triangle": AlertTriangle,
  activity: Activity,
  user: User,
  calendar: Calendar,
  "trending-up": TrendingUp,
  users: Users,
  phone: Phone,
  stethoscope: Stethoscope,
};

interface SectionIconProps {
  icon: string;
  className?: string;
}

export function SectionIcon({ icon, className }: SectionIconProps) {
  const Icon = ICON_MAP[icon] ?? Activity;
  return <Icon className={cn("h-4 w-4", className)} />;
}

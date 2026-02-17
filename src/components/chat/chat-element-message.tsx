"use client";

import type { ChatElements, ChatSection } from "@/types/chat";
import { LabResultRenderer } from "./element-renderers/lab-result-renderer";
import { LabTrendRenderer } from "./element-renderers/lab-trend-renderer";
import { CareTeamRenderer } from "./element-renderers/care-team-renderer";
import { DoctorAvailabilityRenderer } from "./element-renderers/doctor-availability-renderer";
import { PreBookingRenderer } from "./element-renderers/pre-booking-renderer";
import { GenericSectionRenderer } from "./element-renderers/generic-section-renderer";

interface ChatElementMessageProps {
  elements: ChatElements;
}

function renderSection(key: string, section: ChatSection) {
  switch (key) {
    case "lab-result-view":
      return <LabResultRenderer key={key} section={section} />;
    case "lab-trend-view":
      return <LabTrendRenderer key={key} section={section} />;
    case "contact-care-team":
      return <CareTeamRenderer key={key} section={section} />;
    case "doctor-availability":
      return <DoctorAvailabilityRenderer key={key} section={section} />;
    case "pre-booking-appointment":
      return <PreBookingRenderer key={key} section={section} />;
    default:
      return <GenericSectionRenderer key={key} sectionKey={key} section={section} />;
  }
}

export function ChatElementMessage({ elements }: ChatElementMessageProps) {
  const sectionKeys = elements._meta.section_order
    ?? Object.keys(elements.sections);

  return (
    <div className="flex flex-col gap-2">
      {sectionKeys.map((key) => {
        const section = elements.sections[key];
        if (!section) return null;
        return renderSection(key, section);
      })}
    </div>
  );
}

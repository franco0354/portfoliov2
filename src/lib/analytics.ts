import { track } from "@vercel/analytics";

export const ANALYTICS_EVENTS = {
  resumeOpen: "resume_open",
  emailCopy: "email_copy",
  outboundClick: "outbound_click",
} as const;

export type ResumeLocation = "hero" | "contact" | "palette" | "footer";
export type OutboundKind = "live" | "github";

export function trackResumeOpen(location: ResumeLocation): void {
  track(ANALYTICS_EVENTS.resumeOpen, { location });
}

export function trackEmailCopy(): void {
  track(ANALYTICS_EVENTS.emailCopy);
}

export function trackOutboundClick(project: string, kind: OutboundKind): void {
  track(ANALYTICS_EVENTS.outboundClick, { project, kind });
}

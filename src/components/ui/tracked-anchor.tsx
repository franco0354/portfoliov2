"use client";

import type { ComponentPropsWithoutRef } from "react";
import {
  trackBookingOpen,
  trackOutboundClick,
  trackResumeOpen,
  type BookingLocation,
  type OutboundKind,
  type ResumeLocation,
} from "@/lib/analytics";

export type TrackedAnchorEvent =
  | { name: "resume_open"; location: ResumeLocation }
  | { name: "booking_open"; location: BookingLocation }
  | { name: "outbound_click"; project: string; kind: OutboundKind };

type Props = Omit<ComponentPropsWithoutRef<"a">, "onClick"> & {
  event: TrackedAnchorEvent;
};

/**
 * Tiny client wrapper that emits a non-blocking analytics event on click while
 * keeping Server Component parents server-rendered and JS-disabled links native.
 */
export function TrackedAnchor({ event, children, ...props }: Props) {
  const handleClick = () => {
    if (event.name === "resume_open") {
      trackResumeOpen(event.location);
    } else if (event.name === "booking_open") {
      trackBookingOpen(event.location);
    } else {
      trackOutboundClick(event.project, event.kind);
    }
  };

  return (
    <a {...props} onClick={handleClick}>
      {children}
    </a>
  );
}

"use client";

import * as React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardPortal,
  HoverCardTrigger,
  type HoverCardContentProps,
  type HoverCardProps,
  type HoverCardTriggerProps,
} from "./hover-card";

export type PreviewLinkCardProps = HoverCardProps;
export type PreviewLinkCardTriggerProps = HoverCardTriggerProps;
export type PreviewLinkCardContentProps = HoverCardContentProps;

export function PreviewLinkCard(props: PreviewLinkCardProps) {
  return <HoverCard data-slot="preview-link-card" {...props} />;
}

export function PreviewLinkCardTrigger(props: PreviewLinkCardTriggerProps) {
  return <HoverCardTrigger data-slot="preview-link-card-trigger" {...props} />;
}

export function PreviewLinkCardPortal(props: React.ComponentProps<typeof HoverCardPortal>) {
  return <HoverCardPortal data-slot="preview-link-card-portal" {...props} />;
}

export function PreviewLinkCardContent(props: PreviewLinkCardContentProps) {
  return <HoverCardContent data-slot="preview-link-card-content" {...props} />;
}

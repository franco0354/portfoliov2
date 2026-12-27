"use client";

import Image, { type StaticImageData } from "next/image";
import * as React from "react";
import { ExternalLink } from "@/components/ui/icons";
import {
  PreviewLinkCard as PreviewLinkCardPrimitive,
  PreviewLinkCardContent as PreviewLinkCardContentPrimitive,
  PreviewLinkCardPortal as PreviewLinkCardPortalPrimitive,
  PreviewLinkCardTrigger as PreviewLinkCardTriggerPrimitive,
  type PreviewLinkCardContentProps as PreviewLinkCardContentPrimitiveProps,
  type PreviewLinkCardProps as PreviewLinkCardPrimitiveProps,
  type PreviewLinkCardTriggerProps as PreviewLinkCardTriggerPrimitiveProps,
} from "@/components/ui/motion/preview-link-card";
import { cn } from "@/lib/utils";

export type PreviewLinkCardProps = PreviewLinkCardPrimitiveProps;
export function PreviewLinkCard({
  openDelay = 220,
  closeDelay = 120,
  ...props
}: PreviewLinkCardProps) {
  return <PreviewLinkCardPrimitive openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

export type PreviewLinkCardTriggerProps = PreviewLinkCardTriggerPrimitiveProps;
export function PreviewLinkCardTrigger(props: PreviewLinkCardTriggerProps) {
  return <PreviewLinkCardTriggerPrimitive {...props} />;
}

export type PreviewLinkCardContentProps = PreviewLinkCardContentPrimitiveProps;
export function PreviewLinkCardContent({
  className,
  align = "start",
  sideOffset = 8,
  ...props
}: PreviewLinkCardContentProps) {
  return (
    <PreviewLinkCardPortalPrimitive>
      <PreviewLinkCardContentPrimitive
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-[85] w-72 origin-(--radix-hover-card-content-transform-origin) overflow-hidden rounded-sm border border-line-strong bg-surface text-fg outline-none",
          className,
        )}
        {...props}
      />
    </PreviewLinkCardPortalPrimitive>
  );
}

export interface PreviewLinkCardImageProps {
  src: StaticImageData;
  alt: string;
  className?: string;
}

export function PreviewLinkCardImage({ src, alt, className }: PreviewLinkCardImageProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg",
        className,
      )}
    >
      <Image src={src} alt={alt} fill sizes="288px" className="object-cover object-top" />
    </div>
  );
}

export interface LocalPreviewLinkProps {
  href: string;
  title: string;
  description?: string;
  meta?: string;
  image?: StaticImageData;
  imageAlt?: string;
  children: React.ReactNode;
  triggerClassName?: string;
}

/**
 * Signal-compliant link preview card using local StaticImageData / metadata props
 * (never calls external preview APIs like microlink.io, respecting CSP `img-src 'self'`).
 */
export function LocalPreviewLink({
  href,
  title,
  description,
  meta,
  image,
  imageAlt,
  children,
  triggerClassName,
}: LocalPreviewLinkProps) {
  const host = (() => {
    try {
      return new URL(href).host;
    } catch {
      return href;
    }
  })();

  return (
    <PreviewLinkCard>
      <PreviewLinkCardTrigger asChild>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("inline-flex items-center gap-1.5", triggerClassName)}
        >
          {children}
        </a>
      </PreviewLinkCardTrigger>
      <PreviewLinkCardContent>
        {image && <PreviewLinkCardImage src={image} alt={imageAlt ?? title} />}
        <div className="space-y-1.5 p-3">
          <div className="flex items-center justify-between gap-2 label-mono text-muted">
            <span className="truncate">{meta ?? host}</span>
            <ExternalLink className="size-3 shrink-0" />
          </div>
          <p className="font-display text-sm font-medium text-fg">{title}</p>
          {description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-muted">{description}</p>
          )}
        </div>
      </PreviewLinkCardContent>
    </PreviewLinkCard>
  );
}

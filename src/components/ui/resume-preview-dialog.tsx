"use client";

import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Download, Printer } from "@/components/ui/icons";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { about } from "@/content/about";
import { capabilityGroups, strongestTools } from "@/content/capabilities";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export interface ResumePreviewDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
}

const credentialFacts = about.facts.filter((fact) =>
  ["Education", "Award", "Research"].includes(fact.label),
);

/**
 * Structured JSX Résumé preview inside a Radix Dialog.
 * Complies with `X-Frame-Options: DENY` and `object-src 'none'` by rendering
 * typed content modules directly (never `<iframe>` or `<object>`).
 */
export function ResumePreviewDialog({ open, onOpenChange, trigger }: ResumePreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="flex max-h-[85dvh] max-w-3xl flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 gap-1 border-b border-line px-6 py-5 pr-16">
          <p className="label-mono text-accent-ink">Résumé preview</p>
          <DialogTitle className="mt-1">{profile.name}</DialogTitle>
          <DialogDescription>
            {profile.role} · {profile.location.city}, {profile.location.country} (
            {profile.location.utcLabel})
          </DialogDescription>
        </DialogHeader>

        <div
          data-lenis-prevent
          data-signal-scroll
          tabIndex={0}
          aria-label="Résumé preview content"
          className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 py-6 outline-none"
        >
          <section className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label-mono text-fg">Summary</h3>
              <span className="label-mono text-muted">(01)</span>
            </div>
            <p className="text-sm leading-relaxed text-fg">{profile.description}</p>
          </section>

          <section className="space-y-4 border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label-mono text-fg">Experience</h3>
              <span className="label-mono text-muted">(02)</span>
            </div>
            <ol className="space-y-6">
              {experience.map((role) => (
                <li key={role.company} className="space-y-2">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="font-display text-base font-medium text-fg">
                      {role.company}
                      <span className="ml-2 text-sm font-normal text-muted">
                        · {role.role}
                        {role.employment ? ` (${role.employment})` : ""}
                      </span>
                    </p>
                    <span className="shrink-0 label-mono text-muted">{role.period}</span>
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                    {role.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.55em] size-1 shrink-0 bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-0.5 label-mono text-muted">{role.stack.join(" · ")}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label-mono text-fg">Education &amp; Credentials</h3>
              <span className="label-mono text-muted">(03)</span>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {credentialFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="label-mono text-muted sm:col-span-3">{fact.label}</dt>
                  <dd className="text-sm text-fg sm:col-span-9">
                    <p className="font-medium">{fact.value}</p>
                    {fact.meta && <p className="mt-0.5 label-mono text-muted">{fact.meta}</p>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="label-mono text-fg">Capabilities</h3>
              <span className="label-mono text-muted">(04)</span>
            </div>
            <p className="text-xs text-muted">
              <span className="mr-2 label-mono text-fg">Strongest:</span>
              {strongestTools.join(" · ")}
            </p>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {capabilityGroups.map((group) => (
                <div key={group.index} className="rounded-sm border border-line bg-bg p-3.5">
                  <dt className="label-mono text-fg">{group.title}</dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-muted">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <DialogFooter className="shrink-0 border-t border-line bg-surface px-6 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            <Printer className="size-3.5" />
            <span>Print résumé</span>
          </button>
          <TrackedAnchor
            event={{ name: "resume_open", location: "resume_page" }}
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary" }))}
          >
            <Download className="size-3.5" />
            <span>Download PDF</span>
          </TrackedAnchor>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

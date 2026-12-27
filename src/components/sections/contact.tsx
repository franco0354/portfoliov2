import { CopyEmail } from "@/components/sections/copy-email";
import { AnimatedArrowIcon, AnimatedDownloadIcon } from "@/components/ui/motion/animate-icon";
import {
  RippleButton as RippleButtonPrimitive,
  RippleButtonRipples,
} from "@/components/ui/motion/button";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { profile } from "@/content/profile";

/**
 * 06 Contact. Confident editorial CTA, oversized clickable copy-to-clipboard
 * email, availability line and direct résumé download. No generic form wall.
 */
export function Contact() {
  const bookingUrl = profile.booking?.trim();
  const replyTime = profile.replyTime?.trim();

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="contact"
          index="06"
          label="Contact"
          aside="Direct"
          title="Let’s talk about what you’re building."
        />

        <div className="container-x mt-10 grid-layout gap-y-10 sm:mt-12 lg:mt-14">
          <div data-reveal className="col-span-full lg:col-span-10 lg:col-start-3">
            <CopyEmail email={profile.email} />
          </div>

          <div
            data-reveal
            className="col-span-full grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-12 sm:items-center lg:col-span-10 lg:col-start-3"
          >
            <div className="space-y-2 sm:col-span-7">
              <p className="label-mono text-fg">
                {profile.location.city}, {profile.location.countryCode} ·{" "}
                {profile.location.utcLabel}
              </p>
              <p className="text-sm text-muted">
                Open to remote Software Engineer roles across US, AU and NZ overlap.
              </p>
              {replyTime && <p className="text-sm text-muted">{replyTime}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-5 sm:justify-end">
              {bookingUrl && (
                <TrackedAnchor
                  event={{ name: "booking_open", location: "contact" }}
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-sm border border-line-strong px-4 py-2.5 label-mono text-fg transition-colors duration-[var(--dur-micro)] hover:border-fg hover:bg-surface"
                >
                  <span>Book a 20-min call</span>
                  <AnimatedArrowIcon
                    direction="up-right"
                    className="size-3.5 text-accent-ink [&_svg]:size-3.5"
                  />
                </TrackedAnchor>
              )}

              <TrackedAnchor
                event={{ name: "resume_open", location: "contact" }}
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid"
              >
                <RippleButtonPrimitive
                  asChild
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-line-strong bg-transparent px-4 py-2.5 label-mono text-fg transition-colors duration-[var(--dur-micro)] group-focus-visible:border-fg group-focus-visible:bg-surface fine:group-hover:border-fg fine:group-hover:bg-surface"
                >
                  <span>
                    <AnimatedDownloadIcon className="size-3.5 text-accent-ink [&_svg]:size-3.5" />
                    <span>Résumé PDF</span>
                    <RippleButtonRipples />
                  </span>
                </RippleButtonPrimitive>
              </TrackedAnchor>
            </div>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}

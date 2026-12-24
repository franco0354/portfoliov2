import { CopyEmail } from "@/components/sections/copy-email";
import { ArrowUpRight, Download } from "@/components/ui/icons";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { profile } from "@/content/profile";

/**
 * 06 Contact. Confident editorial CTA, oversized clickable copy-to-clipboard
 * email, social links and direct résumé download. No generic form wall.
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

        <div className="container-x mt-14 grid-layout gap-y-12 sm:mt-16 lg:mt-20">
          <div data-reveal className="col-span-full lg:col-span-10 lg:col-start-3">
            <CopyEmail email={profile.email} />
          </div>

          <div
            data-reveal
            className="col-span-full grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-12 lg:col-span-10 lg:col-start-3"
          >
            <div className="space-y-2 sm:col-span-5">
              <p className="label-mono text-fg">
                {profile.location.city}, {profile.location.countryCode} ·{" "}
                {profile.location.utcLabel}
              </p>
              <p className="text-sm text-muted">Remote-friendly across APAC, AU and US overlap.</p>
              {replyTime && <p className="text-sm text-muted">{replyTime}</p>}
            </div>

            <div className="flex flex-wrap items-start gap-x-8 gap-y-4 sm:col-span-7 sm:justify-end">
              {profile.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 label-mono text-fg"
                >
                  <span className="link-wipe">{s.label}</span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}

              {bookingUrl && (
                <TrackedAnchor
                  event={{ name: "booking_open", location: "contact" }}
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-sm border border-line-strong px-3.5 py-2.5 label-mono text-fg transition-colors duration-200 hover:border-fg"
                >
                  <span>Book a 20-min call</span>
                  <ArrowUpRight className="size-3.5 text-accent-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </TrackedAnchor>
              )}

              <TrackedAnchor
                event={{ name: "resume_open", location: "contact" }}
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-sm border border-line-strong px-3.5 py-2.5 label-mono text-fg transition-colors duration-200 hover:border-fg"
              >
                <Download className="size-3.5 text-accent-ink transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Résumé PDF</span>
              </TrackedAnchor>
            </div>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}

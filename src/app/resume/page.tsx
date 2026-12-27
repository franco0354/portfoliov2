import type { Metadata } from "next";
import { ResumeActions } from "@/components/resume/resume-actions";
import { ArrowLeft, ArrowUpRight, Download } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { RevealScope } from "@/components/ui/reveal-scope";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { about } from "@/content/about";
import { capabilityGroups, strongestTools } from "@/content/capabilities";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { workItems } from "@/content/work";

const resumeDescription = `Web résumé for ${profile.name}, ${profile.role}: work history, shipped projects, education, awards and stack.`;

export const metadata: Metadata = {
  title: "Résumé",
  description: resumeDescription,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: `${profile.url}/resume`,
    title: `Résumé · ${profile.name}`,
    description: resumeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `Résumé · ${profile.name}`,
    description: resumeDescription,
  },
};

function ResumeSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 border-t border-line pt-6 print:mt-6 print:pt-4">
      <div className="mb-5 flex items-baseline justify-between gap-4 print:mb-3">
        <h2 className="label-mono text-fg">{title}</h2>
        <span className="label-mono text-muted">({index})</span>
      </div>
      {children}
    </section>
  );
}

const credentialFacts = about.facts.filter((fact) =>
  ["Education", "Award", "Research"].includes(fact.label),
);

export default function ResumePage() {
  return (
    <article className="resume-page container-x pt-[calc(var(--header-h)+3rem)] pb-16 sm:pt-[calc(var(--header-h)+4.5rem)]">
      <RevealScope afterRouteTransition>
        <div className="resume-sheet mx-auto max-w-[70ch]">
          {/* Top utility bar (hidden in print) */}
          <div
            data-print-hidden
            data-stagger-in
            className="mb-10 flex items-center justify-between gap-4 border-b border-line pb-5"
          >
            <NavLink
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 label-mono text-muted transition-colors duration-[var(--dur-micro)] hover:text-fg focus-visible:text-fg"
            >
              <ArrowLeft className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-focus-visible:-translate-x-1 motion-safe:fine:group-hover:-translate-x-1" />
              <span className="link-wipe">Portfolio</span>
            </NavLink>

            <span className="label-mono text-muted">Web Résumé</span>
          </div>

          {/* Identity Header */}
          <header
            data-stagger-in
            className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start"
          >
            <div className="space-y-3">
              <h1 className="font-display text-h3 font-medium text-fg sm:text-[2.75rem] sm:leading-[1.02]">
                {profile.name}
              </h1>
              <p className="text-base text-muted">{profile.role}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 label-mono text-muted">
                <span>
                  {profile.location.city}, {profile.location.country} ({profile.location.utcLabel})
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-fg transition-colors hover:text-accent-ink"
                >
                  {profile.email}
                </a>
                <a
                  href={profile.url}
                  data-print-no-url
                  className="text-fg transition-colors hover:text-accent-ink"
                >
                  francogregorio.com
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 label-mono text-muted">
                {profile.socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-fg transition-colors hover:text-accent-ink"
                  >
                    <span className="link-wipe">{social.label}</span>
                    <ArrowUpRight className="size-3 text-muted print:hidden" />
                  </a>
                ))}
              </div>
            </div>

            <div data-print-hidden className="shrink-0 print:hidden">
              <ResumeActions resumeHref={profile.resume} />
              <TrackedAnchor
                event={{ name: "resume_open", location: "resume_page" }}
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm border border-fg bg-fg px-4 py-2.5 font-mono text-mono tracking-[0.08em] uppercase text-bg transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink fine:hover:border-accent fine:hover:bg-accent fine:hover:text-on-accent [html:not(.js)_&]:inline-flex"
              >
                <Download className="size-3.5 transition-transform duration-[var(--dur-mark)] ease-[var(--ease-out-expo)] motion-safe:group-hover:translate-y-0.5" />
                <span>Download PDF</span>
              </TrackedAnchor>
            </div>
          </header>

          {/* 01 Summary */}
          <ResumeSection index="01" title="Summary">
            <p className="text-base leading-relaxed text-fg">{profile.description}</p>
          </ResumeSection>

          {/* 02 Experience */}
          <ResumeSection index="02" title="Experience">
            <ol className="space-y-8 print:space-y-5">
              {experience.map((role) => (
                <li key={role.company} className="resume-entry">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="font-display text-lead font-medium text-fg">
                        {role.url ? (
                          <a
                            href={role.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-print-no-url
                            className="hover:underline"
                          >
                            {role.company}
                          </a>
                        ) : (
                          role.company
                        )}
                      </h3>
                      {role.companyNote && (
                        <span className="label-mono text-muted">{role.companyNote}</span>
                      )}
                    </div>
                    <span className="shrink-0 label-mono text-muted">{role.period}</span>
                  </div>

                  <div className="mt-1 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="text-sm text-fg">
                      {role.role}
                      {role.employment ? ` · ${role.employment}` : ""}
                    </p>
                    <span className="label-mono text-muted">{role.location}</span>
                  </div>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted print:mt-2 print:space-y-1">
                    {role.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-[0.65em] size-1 shrink-0 bg-accent print:bg-fg"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 label-mono text-muted print:mt-2">{role.stack.join(" · ")}</p>
                </li>
              ))}
            </ol>
          </ResumeSection>

          {/* 03 Selected Projects */}
          <ResumeSection index="03" title="Selected Projects">
            <ol className="divide-y divide-line border-b border-line">
              {workItems.map((project) => (
                <li key={project.slug} className="resume-entry py-5 first:pt-0 print:py-3">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="font-display text-base font-medium text-fg">
                        <NavLink
                          href={`/work/${project.slug}`}
                          data-print-no-url
                          className="group inline-flex items-baseline gap-1"
                        >
                          <span className="link-wipe">{project.title}</span>
                        </NavLink>
                      </h3>
                      <span className="label-mono text-muted">{project.role}</span>
                    </div>
                    <span className="shrink-0 label-mono text-muted">{project.year}</span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

                  <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <p className="label-mono text-muted">{project.stack.join(" · ")}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 label-mono">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-fg"
                        >
                          <span className="link-wipe">Live</span>
                          <ArrowUpRight className="size-3 text-muted print:hidden" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-muted hover:text-fg"
                        >
                          <span className="link-wipe">GitHub</span>
                          <ArrowUpRight className="size-3 print:hidden" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </ResumeSection>

          {/* 04 Education & Awards */}
          <ResumeSection index="04" title="Education &amp; Awards">
            <dl className="divide-y divide-line border-b border-line">
              {credentialFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="resume-entry grid grid-cols-1 gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-12 sm:items-baseline print:py-2.5"
                >
                  <dt className="label-mono text-muted sm:col-span-3">{fact.label}</dt>
                  <dd className="space-y-0.5 text-sm text-fg sm:col-span-9">
                    <p className="font-medium">{fact.value}</p>
                    {fact.meta && <p className="label-mono text-muted">{fact.meta}</p>}
                  </dd>
                </div>
              ))}
            </dl>
          </ResumeSection>

          {/* 05 Skills */}
          <ResumeSection index="05" title="Skills">
            <p className="mb-5 text-sm text-muted print:mb-3">
              <span className="mr-2 label-mono text-fg">Strongest in:</span>
              <span className="text-fg">{strongestTools.join(" · ")}</span>
            </p>
            <dl className="divide-y divide-line border-y border-line">
              {capabilityGroups.map((group) => (
                <div
                  key={group.title}
                  className="resume-entry grid grid-cols-1 gap-x-6 gap-y-1 py-3.5 sm:grid-cols-12 sm:items-baseline print:py-2"
                >
                  <dt className="label-mono text-muted sm:col-span-3">{group.title}</dt>
                  <dd className="text-sm text-fg sm:col-span-9">{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </ResumeSection>
        </div>
      </RevealScope>
    </article>
  );
}

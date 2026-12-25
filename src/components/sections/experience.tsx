import { ArrowUpRight } from "@/components/ui/icons";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { experience } from "@/content/experience";

/**
 * 04 Experience. Minimal hairline timeline using native <details> rows so
 * expanding impact bullets works without JS and animates cleanly with CSS.
 */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="experience"
          index="04"
          label="Experience"
          aside="2025 — Present"
          title="Where I’ve shipped production software."
        />

        <div className="container-x mt-10 sm:mt-12 lg:mt-14">
          {/* Desktop table column labels */}
          <div
            aria-hidden
            className="grid-layout hidden border-b border-line pb-3 label-mono text-muted lg:grid"
          >
            <span className="col-span-2">Period</span>
            <span className="col-span-4 col-start-3">Company</span>
            <span className="col-span-3 col-start-7">Role</span>
            <span className="col-span-3 col-start-10 text-right">Location</span>
          </div>

          <ol data-reveal-group className="border-t border-line lg:border-t-0">
            {experience.map((item) => (
              <li key={item.company} data-reveal-item className="border-b border-line">
                <details open={item.defaultOpen} className="exp-details group">
                  <summary className="cursor-pointer py-6 transition-colors duration-200 hover:bg-surface/40 lg:py-8">
                    <div className="grid-layout items-baseline gap-y-2">
                      <div className="col-span-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:col-span-3 lg:col-span-2">
                        <span className="label-mono text-muted">{item.period}</span>
                        {item.employment && (
                          <span className="label-mono text-muted">· {item.employment}</span>
                        )}
                      </div>

                      <div className="col-span-1 col-start-4 justify-self-end sm:col-start-8 lg:hidden">
                        <PlusIcon />
                      </div>

                      <div className="col-span-full flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:col-span-4 lg:col-start-3">
                        <span className="font-display text-h3 font-medium text-fg">
                          {item.company}
                        </span>
                        {item.companyNote && (
                          <span className="label-mono text-muted">{item.companyNote}</span>
                        )}
                      </div>

                      <span className="col-span-2 text-sm text-fg sm:col-span-4 lg:col-span-3 lg:col-start-7 lg:text-base">
                        {item.role}
                      </span>

                      <div className="col-span-2 flex items-center justify-end gap-5 sm:col-span-4 lg:col-span-3 lg:col-start-10">
                        <span className="label-mono text-muted">{item.location}</span>
                        <span className="hidden lg:inline-flex">
                          <PlusIcon />
                        </span>
                      </div>
                    </div>
                  </summary>

                  <div className="grid-layout pb-8 lg:pb-10">
                    <div className="col-span-full space-y-6 lg:col-span-8 lg:col-start-3">
                      <ul className="max-w-[65ch] space-y-3 text-sm text-muted sm:text-base">
                        {item.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-3.5">
                            <span aria-hidden className="mt-[0.65em] size-1 shrink-0 bg-accent" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                        <p className="label-mono text-muted">{item.stack.join(" · ")}</p>
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-1.5 label-mono text-fg"
                          >
                            <span className="link-wipe">{item.company}</span>
                            <ArrowUpRight className="size-3 text-muted transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </RevealScope>
    </section>
  );
}

function PlusIcon() {
  return (
    <span
      aria-hidden
      className="relative inline-flex size-6 items-center justify-center rounded-sm border border-line-strong text-muted transition-colors duration-200 group-hover:border-fg group-hover:text-fg"
    >
      <span className="h-px w-2.5 bg-current" />
      <span className="exp-plus-v absolute h-2.5 w-px bg-current" />
    </span>
  );
}

import { ArrowUpRight } from "@/components/ui/icons";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { labItems } from "@/content/principles";

/**
 * 07 Lab. Compact index for smaller utility builds and practice projects so
 * Selected Work stays focused without hiding earlier output.
 */
export function Lab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="pt-section">
      <RevealScope>
        <SectionHeader id="lab" index="07" label="Lab" aside="Earlier & Utilities" />

        <div className="container-x mt-10 grid-layout sm:mt-12">
          <p className="col-span-full max-w-[52ch] text-sm text-muted lg:col-span-4 lg:col-start-3">
            Smaller tools and utility builds outside the main case studies.
          </p>

          <ul
            data-reveal-group
            className="col-span-full mt-8 border-t border-line lg:col-span-10 lg:col-start-3 lg:mt-10"
          >
            {labItems.map((item) => (
              <li
                key={item.title}
                data-reveal-item
                className="grid grid-cols-1 items-baseline gap-x-gutter gap-y-2 border-b border-line py-5 lg:grid-cols-10"
              >
                <div className="flex items-baseline gap-3 lg:col-span-3">
                  <span className="label-mono text-muted">{item.index}</span>
                  <h3 className="font-display text-base font-medium text-fg">{item.title}</h3>
                </div>

                <p className="text-sm text-muted lg:col-span-3">{item.note}</p>

                <p className="label-mono text-muted lg:col-span-2">
                  {item.stack.slice(0, 2).join(" · ")}
                </p>

                <div className="flex items-center gap-4 lg:col-span-2 lg:justify-end">
                  {item.live && (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 label-mono text-fg"
                    >
                      <span className="link-wipe">Live</span>
                      <ArrowUpRight className="size-3 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 label-mono text-muted transition-colors hover:text-fg"
                    >
                      <span className="link-wipe">Code</span>
                      <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                  {!item.live && !item.github && (
                    <span className="label-mono text-muted">{item.year}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </RevealScope>
    </section>
  );
}

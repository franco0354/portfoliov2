import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { principles } from "@/content/principles";

/**
 * 06 Principles. Four numbered engineering statements on full-width hairline
 * rows — index in the left margin, statement in display type, rationale beside it.
 */
export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="principles"
          index="06"
          label="Principles"
          aside="04 Rules"
          title="How I write and ship code."
        />

        <div className="container-x mt-14 sm:mt-16 lg:mt-20">
          <ol data-reveal-group className="border-t border-line">
            {principles.map((p) => (
              <li
                key={p.index}
                data-reveal-item
                className="grid-layout items-baseline gap-y-3 border-b border-line py-8 sm:py-10 lg:py-12"
              >
                <span className="col-span-1 label-mono text-accent-ink lg:col-span-2">
                  {p.index}
                </span>
                <h3 className="col-span-3 font-display text-h3 font-medium text-fg sm:col-span-7 lg:col-span-5 lg:col-start-3">
                  {p.title}
                </h3>
                <p className="col-span-full max-w-[50ch] text-sm text-muted sm:text-base lg:col-span-5 lg:col-start-8">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </RevealScope>
    </section>
  );
}

import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { capabilityGroups, strongestTools } from "@/content/capabilities";

/**
 * 05 Capabilities. Highlights the 4 primary production tools first, followed by
 * grouped typographic text lists (zero logo soup, zero progress bars).
 */
export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="capabilities"
          index="05"
          label="Capabilities"
          aside="Core Stack"
          title="Tools I reach for in production."
        />

        <div className="container-x mt-10 sm:mt-12 lg:mt-14">
          <div
            data-reveal
            className="mb-10 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-line py-4 sm:mb-12"
          >
            <span className="label-mono text-accent-ink">Strongest in:</span>
            <p className="font-display text-lead font-medium text-fg">
              {strongestTools.join(" · ")}
            </p>
          </div>

          <div
            data-reveal-group
            className="grid grid-cols-1 gap-x-gutter gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {capabilityGroups.map((group) => (
              <div key={group.title} data-reveal-item className="border-t border-line pt-5">
                <div className="mb-6 flex items-baseline justify-between">
                  <h3 className="font-display text-lead font-medium text-fg">{group.title}</h3>
                  <span className="label-mono text-muted">{group.index}</span>
                </div>
                <ul className="space-y-2.5 text-sm text-muted">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line/60 pb-2.5 text-fg/90 last:border-b-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </RevealScope>
    </section>
  );
}

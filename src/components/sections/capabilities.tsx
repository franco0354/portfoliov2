import dynamic from "next/dynamic";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { capabilityGroups, strongestTools } from "@/content/capabilities";

const CapabilitiesFiles = dynamic(
  () => import("@/components/sections/capabilities-files").then((mod) => mod.CapabilitiesFiles),
  { ssr: true },
);

/**
 * 05 Capabilities. Highlights the 4 primary production tools first, followed by
 * the interactive `CapabilitiesFiles` stack tree (SSR-rendered, lazy `domMax`).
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

          <CapabilitiesFiles groups={capabilityGroups} />
        </div>
      </RevealScope>
    </section>
  );
}

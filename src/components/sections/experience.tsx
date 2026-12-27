import { ExperienceAccordion } from "@/components/sections/experience-accordion";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { experience } from "@/content/experience";

/**
 * 04 Experience. Server Component shell preserving SSR copy and column labels,
 * delegating interactive expansion to the `ExperienceAccordion` client leaf.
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

          <ExperienceAccordion items={experience} />
        </div>
      </RevealScope>
    </section>
  );
}

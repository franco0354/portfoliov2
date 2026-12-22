import { Availability } from "@/components/layout/availability";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/content/profile";

/*
 * Step 2 shell: real hero markup (motion arrives in Step 3) plus section anchors,
 * so the header, nav, Lenis, cursor and footer can be reviewed end to end.
 * Each section is replaced by its real implementation in Steps 3–5.
 */

const sections = [
  { id: "work", index: "02", label: "Selected Work", aside: "2023 — 2026" },
  { id: "about", index: "03", label: "About" },
  { id: "experience", index: "04", label: "Experience", aside: "2025 — Now" },
  { id: "capabilities", index: "05", label: "Capabilities" },
  { id: "principles", index: "06", label: "Principles" },
  { id: "lab", index: "07", label: "Lab" },
  { id: "contact", index: "08", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="flex min-h-[100svh] flex-col pt-header">
        <div className="container-x grid-layout flex-1 content-end pb-10 lg:pb-14">
          <h1 id="hero-title" className="col-span-full text-display">
            <span className="block">I build data-heavy</span>
            <span className="block sm:pl-[12%]">web products, from the</span>
            <span className="block lg:pl-[38%]">
              warehouse to the <em className="font-serif font-normal tracking-[-0.01em]">pixel.</em>
            </span>
          </h1>
        </div>
        <div className="container-x">
          <dl className="grid-layout gap-y-3 border-t border-line py-5 label-mono text-muted">
            <div className="col-span-2 lg:col-span-2">
              <dt className="sr-only">Role</dt>
              <dd className="text-fg">{profile.role}</dd>
            </div>
            <div className="col-span-2 lg:col-span-2 lg:col-start-4">
              <dt className="sr-only">Location</dt>
              <dd>
                {profile.location.city}, {profile.location.countryCode}
              </dd>
            </div>
            <div className="col-span-2 lg:col-span-2 lg:col-start-7">
              <dt className="sr-only">Experience</dt>
              <dd>Since {profile.since}</dd>
            </div>
            <div className="col-span-full sm:col-span-4 sm:col-start-5 sm:justify-self-end lg:col-span-3 lg:col-start-10">
              <dt className="sr-only">Status</dt>
              <dd>
                <Availability />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          className="min-h-[70vh] pt-section"
        >
          <SectionHeader
            id={s.id}
            index={s.index}
            label={s.label}
            aside={s.aside}
            title={s.label}
          />
        </section>
      ))}
    </>
  );
}

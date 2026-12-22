import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/work/selected-work";
import { SectionHeader } from "@/components/ui/section-header";

/*
 * Sections 03–08 are anchors with headers only for now. They get their real
 * implementations in Step 5.
 */
const placeholders = [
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
      <Hero />
      <SelectedWork />
      {placeholders.map((s) => (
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

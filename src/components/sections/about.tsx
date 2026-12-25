import Image from "next/image";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { about, aboutPortrait } from "@/content/about";
import { profile } from "@/content/profile";

/**
 * 03 About. Asymmetric two-column Swiss layout: monochrome-to-color portrait
 * on cols 1–5, first-person engineering bio and mono credential list on cols 7–12.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-section">
      <RevealScope>
        <SectionHeader
          id="about"
          index="03"
          label="About"
          aside={`${profile.location.city}, ${profile.location.countryCode}`}
          title={about.heading}
        />

        <div className="container-x mt-10 grid-layout gap-y-10 sm:mt-12 lg:mt-14">
          {/* Portrait column */}
          <figure className="col-span-full self-start sm:col-span-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:col-start-1">
            <div
              data-clip-reveal
              className="group portrait-backdrop relative aspect-square w-full overflow-hidden rounded-md border border-line bg-surface"
            >
              <Image
                src={aboutPortrait}
                alt="Portrait of Franco Gregorio"
                fill
                placeholder="blur"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 33vw"
                className="origin-bottom object-cover object-[50%_15%] contrast-[1.06] grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.02] group-hover:contrast-100 group-hover:grayscale-0"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 label-mono text-muted">
              <span>
                Fig. 01 — {profile.location.city}, {profile.location.countryCode}
              </span>
              <span className="shrink-0 whitespace-nowrap">14.8° N · 120.9° E</span>
            </figcaption>
          </figure>

          {/* Bio + Credentials column */}
          <div className="col-span-full flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-6">
            <div data-reveal-group className="space-y-6">
              <p data-reveal-item className="font-display text-lead font-medium text-fg">
                {about.lead}
              </p>

              <div data-reveal-item className="max-w-[65ch] space-y-5 text-base text-muted">
                {about.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </div>

            <dl data-reveal className="border-t border-line">
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="label-mono text-muted sm:col-span-3">{fact.label}</dt>
                  <dd className="text-sm text-fg sm:col-span-9">
                    <span className="font-medium">{fact.value}</span>
                    {fact.meta && (
                      <span className="mt-0.5 block label-mono text-muted sm:mt-0 sm:ml-3 sm:inline">
                        {fact.meta}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}

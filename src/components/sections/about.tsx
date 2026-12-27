import Image from "next/image";
import { RevealScope } from "@/components/ui/reveal-scope";
import { SectionHeader } from "@/components/ui/section-header";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { about, aboutPortrait } from "@/content/about";

function renderFactMeta(meta: string) {
  const gwaToken = "1.50 / 1.00";
  if (!meta.includes(gwaToken)) return meta;

  const [before, after] = meta.split(gwaToken);
  return (
    <>
      {before}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="-my-3 inline-flex min-h-11 items-center border-b border-dotted border-line-strong text-fg transition-colors duration-[var(--dur-micro)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-accent-ink"
          >
            {gwaToken}
          </button>
        </TooltipTrigger>
        <TooltipContent>
          Philippine inverted grading scale: 1.00 = highest (Dean&apos;s List equivalent)
        </TooltipContent>
      </Tooltip>
      {after}
    </>
  );
}

/**
 * 03 About. Asymmetric two-column Swiss layout: monochrome-to-color portrait
 * on cols 1–5, first-person engineering bio and mono credential list on cols 7–12.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-section">
      <RevealScope>
        <SectionHeader id="about" index="03" label="About" aside="Profile" title={about.heading} />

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
              <span>Fig. 01 · Portrait</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="-my-3 inline-flex min-h-11 shrink-0 items-center border-b border-dotted border-line-strong whitespace-nowrap text-muted transition-colors duration-[var(--dur-micro)] outline-none focus-visible:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink focus-visible:outline-solid fine:hover:text-fg"
                  >
                    14.8° N · 120.9° E
                  </button>
                </TooltipTrigger>
                <TooltipContent>Central Luzon, Philippines</TooltipContent>
              </Tooltip>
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
                        {renderFactMeta(fact.meta)}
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

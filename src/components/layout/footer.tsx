import { BackToTop } from "@/components/layout/back-to-top";
import { Wordmark } from "@/components/layout/wordmark";
import { ArrowUpRight } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/nav-link";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { nav, profile } from "@/content/profile";

// Rendered at build time, so this is the deploy date.
const updated = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: profile.location.timeZone,
}).format(new Date());
const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
const year = new Date().getFullYear();

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 label-mono text-muted">({title})</h2>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-section overflow-hidden border-t border-line">
      <div className="container-x grid-layout gap-y-12 pt-16 pb-12 sm:pt-20 lg:pt-28 lg:pb-20">
        <div className="col-span-2 sm:col-span-2 lg:col-span-2">
          <Column title="Index">
            <ul className="space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="group inline-flex text-fg">
                    <span className="link-wipe">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </Column>
        </div>

        <div className="col-span-2 sm:col-span-3 lg:col-span-3 lg:col-start-4">
          <Column title="Elsewhere">
            <ul className="space-y-2 text-sm">
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-fg"
                  >
                    <span className="link-wipe">{s.label}</span>
                    <ArrowUpRight className="size-3 text-muted transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
              <li>
                <TrackedAnchor
                  event={{ name: "resume_open", location: "footer" }}
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-fg"
                >
                  <span className="link-wipe">Résumé</span>
                  <span className="label-mono text-[0.625rem] text-muted">PDF</span>
                </TrackedAnchor>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="group inline-flex text-fg">
                  <span className="link-wipe">Email</span>
                </a>
              </li>
            </ul>
          </Column>
        </div>

        <div className="col-span-4 sm:col-span-3 sm:col-start-6 lg:col-span-4 lg:col-start-9">
          <Column title="Colophon">
            <div className="space-y-2 text-sm text-muted">
              <p>
                Built with <span className="text-fg">Next.js</span>, deployed on{" "}
                <span className="text-fg">Vercel</span>.
              </p>
              <p>Set in General Sans, Geist and Geist Mono.</p>
              <p className="pt-2 label-mono">
                Updated <time className="text-fg">{updated}</time>
                {commit && <span> · {commit}</span>}
              </p>
            </div>
            <div className="mt-8">
              <BackToTop />
            </div>
          </Column>
        </div>
      </div>

      <Wordmark text={profile.name} />

      <div className="container-x">
        <div className="flex flex-col gap-1 border-t border-line py-5 label-mono text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}
          </p>
          <p>
            {profile.location.city}, {profile.location.countryCode} · {profile.location.utcLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}

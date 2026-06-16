import Link from "next/link";
import { siteConfig, socialLinks } from "@/lib/content/site";
import { Container } from "@/components/ui/Container";

function SocialIcon({ icon }: { icon: (typeof socialLinks)[number]["icon"] }) {
  const paths: Record<string, string> = {
    facebook:
      "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
    twitter: "M4 4l11 6-11 6V4zm13 0v12h3V4h-3z",
    instagram:
      "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 3a3 3 0 100 6 3 3 0 000-6zm-8 1a1 1 0 100 2 1 1 0 000-2z",
    youtube: "M10 8l6 4-6 4V8zm10-4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z",
  };

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d={paths[icon]} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-rule bg-accent-dark text-white">
      <Container>
        <div className="grid gap-px bg-rule sm:grid-cols-[1fr_auto]">
          <div className="bg-accent-dark py-10 pr-8">
            <p className="text-caption text-white/50">Scientific Consulting</p>
            <p className="mt-3 text-h3 font-light text-white">{siteConfig.shortName}</p>
            <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-white/60">
              Laboratory automation consulting — 3D bioprinting, microarray
              printing, and nanodispensing solutions.
            </p>
          </div>

          <div className="flex items-center gap-px bg-rule">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-full min-h-[4.5rem] w-14 items-center justify-center bg-accent-dark text-white/70 transition-colors hover:text-accent"
                {...(social.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-caption text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <Link href="/terms-and-conditions" className="hover:text-accent transition-colors">
            Terms and Conditions
          </Link>
        </div>
      </Container>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white">
      <Container>
        <div className="flex h-14 items-stretch justify-between sm:h-16">
          <Link
            href="/"
            className="flex items-center text-caption text-accent-dark"
          >
            Scie-Con
          </Link>

          <nav className="hidden items-stretch md:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center border-l border-rule px-6 text-caption transition-colors hover:text-accent",
                  isActive(link.href)
                    ? "text-accent"
                    : "text-foreground/70",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

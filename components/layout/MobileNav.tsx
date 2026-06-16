"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-stretch md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex w-14 items-center justify-center border-l border-rule text-accent-dark"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="sr-only">Menu</span>
        <div className="flex flex-col gap-1">
          <span
            className={cn(
              "block h-px w-5 bg-accent-dark transition-transform",
              open && "translate-y-[5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-accent-dark transition-opacity",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "block h-px w-5 bg-accent-dark transition-transform",
              open && "-translate-y-[5px] -rotate-45",
            )}
          />
        </div>
      </button>

      {open && (
        <nav
          id="mobile-nav"
          className="absolute left-0 right-0 top-14 border-b border-rule bg-white sm:top-16"
          aria-label="Mobile"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-t border-rule">
                <Link
                  href={link.href}
                  className="block px-4 py-4 text-caption text-foreground hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

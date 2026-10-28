import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { contact, nav, profile } from "@/data/portfolioData";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the menu on navigation and lock background scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="leading-tight" aria-label={`${profile.name} — home`}>
          <span className="block font-serif text-xl text-heading">{profile.name}</span>
          <span className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:block">
            Education · Research · Leadership
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              aria-current={isActive(n.to) ? "page" : undefined}
              className={`border-b py-1 text-sm transition-colors duration-200 hover:text-primary ${
                isActive(n.to) ? "border-primary font-semibold text-primary" : "border-transparent text-muted-foreground"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <ul className="container-page py-4">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  aria-current={isActive(n.to) ? "page" : undefined}
                  className={`block border-b border-border py-4 text-lg transition-colors duration-200 ${
                    isActive(n.to) ? "font-semibold text-primary" : "text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-14">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl text-heading">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Education · Research · Leadership</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {nav
            .filter((n) => n.to !== "/")
            .map((n) => (
              <Link key={n.to} to={n.to} className="text-muted-foreground transition-colors duration-200 hover:text-primary">
                {n.label === "Training & Research" ? "Research" : n.label}
              </Link>
            ))}
          <a href={`mailto:${contact.email}`} className="text-muted-foreground transition-colors duration-200 hover:text-primary">
            Email
          </a>
          <a
            href={contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors duration-200 hover:text-primary"
          >
            Facebook
          </a>
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              LinkedIn
            </a>
          )}
        </nav>
      </div>
      <p className="container-page mt-10 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}

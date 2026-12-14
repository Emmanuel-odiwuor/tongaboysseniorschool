import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";

import crest from "@/assets/crest.webp";
import { navItems, school } from "@/lib/school";

import { AuthorsButton } from "./AuthorsDialog";
import { OpenAppButton } from "./OpenAppButton";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
      <div className="hidden bg-charcoal text-charcoal-foreground sm:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 text-xs">
          <span className="font-bold tracking-widest">{school.motto}</span>
          <span className="flex items-center gap-4">
            <a href={school.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone aria-hidden className="size-3.5" /> {school.phone}
            </a>
            <a href={school.emailHref} className="inline-flex items-center gap-1.5 hover:underline">
              <Mail aria-hidden className="size-3.5" /> {school.email}
            </a>
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <img
            src={crest}
            alt="Tonga Boys crest"
            width={56}
            height={48}
            className="h-12 w-14 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-lg font-bold leading-tight text-primary sm:text-xl">
              Tonga Boys
            </span>
            <span className="block truncate text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Senior School
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <OpenAppButton className="hidden md:inline-flex" />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex size-12 items-center justify-center rounded-xl border border-border bg-background text-foreground xl:hidden"
          >
            {menuOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      {/* Laptop menu */}
      <nav aria-label="Main menu" className="hidden border-t border-border bg-primary xl:block">
        <ul className="mx-auto flex max-w-7xl items-center px-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: true }}
                className="block px-4 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-maroon-deep"
                activeProps={{ className: "bg-maroon-deep underline underline-offset-4" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Phone and tablet menu */}
      {menuOpen && (
        <nav aria-label="Main menu" className="border-t border-border bg-card xl:hidden">
          <ul className="mx-auto grid max-w-7xl grid-cols-1 px-2 py-2 sm:grid-cols-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-4 text-base font-bold text-foreground hover:bg-secondary"
                  activeProps={{ className: "bg-secondary text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* On phones the app button sits in its own full-width row of the top menu. */}
      <div className="border-t border-border px-4 py-2 md:hidden">
        <OpenAppButton className="w-full" />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={crest}
              alt="Tonga Boys crest"
              width={64}
              height={55}
              loading="lazy"
              className="h-14 w-16 rounded-lg bg-card object-contain p-1"
            />
            <div>
              <p className="font-display text-lg font-bold">{school.name}</p>
              <p className="text-xs font-bold tracking-widest opacity-80">{school.motto}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed opacity-85">
            Formerly {school.formerName}. {school.type.join(" • ")}.
          </p>
          <p className="mt-2 text-sm opacity-85">
            UIC: {school.uic} • KNEC: {school.knec}
          </p>
        </div>

        <nav aria-label="Footer menu">
          <p className="text-sm font-bold uppercase tracking-widest opacity-70">Quick links</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="flex min-h-11 items-center text-sm hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-widest opacity-70">Contact</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" /> {school.location}
            </li>
            <li>
              <a href={school.phoneHref} className="inline-flex items-center gap-2 hover:underline">
                <Phone aria-hidden className="size-4 shrink-0" /> {school.phone}
              </a>
            </li>
            <li>
              <a href={school.emailHref} className="inline-flex items-center gap-2 break-all hover:underline">
                <Mail aria-hidden className="size-4 shrink-0" /> {school.email}
              </a>
            </li>
          </ul>
          <AuthorsButton className="mt-5 w-full sm:w-auto" />
        </div>
      </div>
      <div className="border-t border-charcoal-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-sm opacity-85">
          © 2026 Tonga Boys Senior School App.
        </p>
      </div>
    </footer>
  );
}

// Wraps every public page (Mode 1): top menu with the app button, then the footer.
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img
        src={crest}
        alt=""
        aria-hidden
        width={480}
        height={415}
        className="pointer-events-none absolute -right-16 top-1/2 hidden w-96 -translate-y-1/2 opacity-10 md:block"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.25em] opacity-85">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-90 sm:text-lg">{intro}</p>
      </div>
    </section>
  );
}

export function Section({
  title,
  intro,
  children,
  tone = "plain",
}: {
  title?: string;
  intro?: string;
  children: ReactNode;
  tone?: "plain" | "soft";
}) {
  return (
    <section className={tone === "soft" ? "bg-secondary" : undefined}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        {title && <h2 className="text-3xl font-black text-primary sm:text-4xl">{title}</h2>}
        {intro && <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">{intro}</p>}
        <div className={title || intro ? "mt-8" : undefined}>{children}</div>
      </div>
    </section>
  );
}

// Closing band on every public page with the big app button.
export function AppBand() {
  return (
    <section className="bg-charcoal text-charcoal-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="text-2xl font-black sm:text-3xl">The school in your hand</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-85 sm:text-base">
            Fees, results, homework, school news, chat and activities for students, teachers, parents, staff and
            alumni.
          </p>
        </div>
        <OpenAppButton big className="w-full shrink-0 md:w-auto" />
      </div>
    </section>
  );
}

export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="rounded-xl border border-border bg-card p-6 shadow-(--shadow-card)">
      <h3 className="text-xl font-bold text-primary">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Images,
  Mail,
  Newspaper,
  Phone,
  Tent,
  ClipboardList,
} from "lucide-react";

import gatePhoto from "@/assets/school-gate.webp";
import { OpenAppButton } from "@/components/site/OpenAppButton";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { AppBand, Section, SiteLayout } from "@/components/site/SiteLayout";
import { newsItems, pageHead, school } from "@/lib/school";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Tonga Boys Senior School, Suba, Homa Bay: a public boys' boarding senior school for Grade 10 to 12 under CBE. Aspire for Excellence.",
    ),
  component: Index,
});

const stats = [
  { value: "700+", label: "Learners" },
  { value: "10–12", label: "Grades" },
  { value: "CBE", label: "Curriculum" },
  { value: "C2", label: "Boys' boarding" },
];

const quickLinks = [
  { to: "/academics", label: "Academics", text: "Grade 10 to 12 learning under CBE.", icon: BookOpen },
  { to: "/admissions", label: "Admissions", text: "How to join after KJSEA.", icon: ClipboardList },
  { to: "/school-life", label: "School Life", text: "Boarding, sports, clubs and more.", icon: Tent },
  { to: "/gallery", label: "Gallery", text: "Photos from around the school.", icon: Images },
  { to: "/news", label: "News", text: "Updates from the school.", icon: Newspaper },
  { to: "/about", label: "About Us", text: "Who we are and what we value.", icon: GraduationCap },
] as const;

function Index() {
  return (
    <SiteLayout>
      {/* Big photo and title */}
      <section className="relative isolate overflow-hidden bg-maroon-deep text-primary-foreground">
        <img
          src={gatePhoto}
          alt="The gate and sign of Tonga Boys, showing the crest and core values"
          width={542}
          height={370}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-maroon-deep via-maroon-deep/80 to-maroon-deep/45" />
        <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-end px-4 pb-12 pt-24 sm:min-h-[38rem] lg:min-h-[42rem] lg:pb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] sm:text-sm">{school.motto}</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
            Tonga Boys Senior School
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-95 sm:text-lg">
            Formerly {school.formerName}. A public boys' boarding school in Suba, Homa Bay, for Grade 10 to 12
            learners under Competency Based Education.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <OpenAppButton big className="w-full border-2 border-primary-foreground/70 sm:w-auto" />
            <Link
              to="/admissions"
              className="btn-school min-h-14 w-full px-6 text-base [--btn-bg:var(--card)] [--btn-fg:var(--primary)] sm:w-auto"
            >
              Admissions <ArrowRight aria-hidden className="size-5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-brand-blue text-primary-foreground">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-3 text-center">
              <dd className="font-display text-4xl font-black sm:text-5xl">{s.value}</dd>
              <dt className="mt-1 text-xs font-bold uppercase tracking-widest opacity-90">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <Section
        title="Explore the school"
        intro="Everything a visitor, parent or new learner needs to know about Tonga Boys Senior School."
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((q) => (
            <li key={q.to}>
              <Link
                to={q.to}
                className="group flex h-full min-h-24 items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-(--shadow-card) transition-transform hover:-translate-y-1"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-brand-blue">
                  <q.icon aria-hidden className="size-7" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold text-foreground">{q.label}</span>
                  <span className="block text-sm text-muted-foreground">{q.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <PhotoPlaceholder label="Principal and school leadership" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-blue">Welcome</p>
            <h2 className="mt-2 text-3xl font-black text-primary sm:text-4xl">A school that aspires for excellence</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Tonga Boys Senior School is a public boys' boarding school in Suba, Homa Bay County, in the Nyanza
              region of Kenya. Under the leadership of the Principal, {school.principal}, more than 700 learners in
              Grade 10 to Grade 12 learn, live and grow together.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Learners join the school after KJSEA and follow Competency Based Education through Senior School.
            </p>
            <Link
              to="/about"
              className="btn-school mt-6 [--btn-active:var(--primary)] [--btn-bg:var(--brand-blue)]"
            >
              About the school <ArrowRight aria-hidden className="size-4 shrink-0" />
            </Link>
          </div>
        </div>
      </Section>

      <Section title="News" intro="Latest updates from the school.">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((n) => (
            <li key={n.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <PhotoPlaceholder label={n.tag} className="aspect-video rounded-none" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">{n.tag}</p>
                <h3 className="mt-2 text-xl font-bold text-foreground">{n.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/news" className="btn-school mt-8 w-full sm:w-auto">
          All news <ArrowRight aria-hidden className="size-4 shrink-0" />
        </Link>
      </Section>

      <Section tone="soft" title="Talk to the school">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href={school.phoneHref}
            className="flex min-h-20 items-center gap-4 rounded-xl border border-border bg-card p-5"
          >
            <Phone aria-hidden className="size-7 shrink-0 text-primary" />
            <span>
              <span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">Call</span>
              <span className="block text-lg font-bold">{school.phone}</span>
            </span>
          </a>
          <a
            href={school.emailHref}
            className="flex min-h-20 items-center gap-4 rounded-xl border border-border bg-card p-5"
          >
            <Mail aria-hidden className="size-7 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</span>
              <span className="block break-all text-lg font-bold">{school.email}</span>
            </span>
          </a>
        </div>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

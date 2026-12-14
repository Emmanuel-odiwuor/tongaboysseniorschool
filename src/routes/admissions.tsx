import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";

import { AppBand, InfoCard, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead, school } from "@/lib/school";

export const Route = createFileRoute("/admissions")({
  head: () =>
    pageHead(
      "Admissions",
      "Join Tonga Boys Senior School in Grade 10 after KJSEA. Public boys' boarding school in Suba, Homa Bay. UIC L8WJ, KNEC 41709201.",
    ),
  component: AdmissionsPage,
});

const steps = [
  { title: "Sit KJSEA", text: "Learners complete Junior School and sit the Kenya Junior School Education Assessment." },
  { title: "Choose Tonga Boys", text: `Select Tonga Boys Senior School. UIC: ${school.uic}, KNEC code: ${school.knec}.` },
  { title: "Receive your placement", text: "Once placed in Grade 10, contact the school office for joining instructions." },
  { title: "Report to school", text: "Report as a boarder on the date given and begin Senior School." },
];

function AdmissionsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Admissions"
        title="Join us in Grade 10"
        intro="Tonga Boys Senior School is a public boys' boarding school. Learners join after KJSEA."
      />

      <Section title="How to join">
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-6">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary font-display text-xl font-black text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" title="School details for placement">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="School type">{school.type.join(" • ")}</InfoCard>
          <InfoCard title="Codes">
            UIC: {school.uic}
            <br />
            KNEC: {school.knec}
          </InfoCard>
          <InfoCard title="Location">{school.location}</InfoCard>
        </div>
      </Section>

      <Section title="Ask the admissions office" intro="Call, email or WhatsApp the school for joining instructions and fees.">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={school.phoneHref} className="btn-school w-full sm:w-auto">
            <Phone aria-hidden className="size-5 shrink-0" /> Call {school.phone}
          </a>
          <a
            href={school.emailHref}
            className="btn-school w-full [--btn-active:var(--primary)] [--btn-bg:var(--brand-blue)] sm:w-auto"
          >
            <Mail aria-hidden className="size-5 shrink-0" /> Email the school
          </a>
          <a
            href={school.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-school w-full [--btn-bg:var(--whatsapp)] sm:w-auto"
          >
            <MessageCircle aria-hidden className="size-5 shrink-0" /> WhatsApp the school
          </a>
        </div>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

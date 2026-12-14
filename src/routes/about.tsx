import { createFileRoute } from "@tanstack/react-router";

import gatePhoto from "@/assets/school-gate.webp";
import { AuthorsButton } from "@/components/site/AuthorsDialog";
import { AppBand, InfoCard, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead, school } from "@/lib/school";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "About Tonga Boys Senior School, formerly Tonga Boys Secondary School: a public boys' boarding school in Suba, Homa Bay County, Kenya.",
    ),
  component: AboutPage,
});

const facts = [
  ["School", school.name],
  ["Formerly", school.formerName],
  ["Type", school.type.join(", ")],
  ["Location", school.location],
  ["Learners", "700+"],
  ["Grades", "Grade 10 to 12 (CBE)"],
  ["Principal", school.principal],
  ["UIC", school.uic],
  ["KNEC code", school.knec],
] as const;

const values = ["Professionalism", "Integrity", "Uprightness", "Discipline", "Teamwork", "Diligence"];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Aspire for Excellence"
        intro="Tonga Boys Senior School, formerly Tonga Boys Secondary School, is a public boys' boarding school in Suba, Homa Bay County."
      />

      <Section>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black text-primary sm:text-4xl">Who we are</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We are a public, regular, C2 boys' boarding school in the Nyanza region of Kenya. More than 700 learners
              study here from Grade 10 to Grade 12 under Competency Based Education, joining after KJSEA.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The school is led by the Principal, {school.principal}, together with teachers and staff who guide
              learners in class, in the dormitories and on the field.
            </p>
            <img
              src={gatePhoto}
              alt="The school gate and sign with the crest and core values"
              width={542}
              height={370}
              loading="lazy"
              className="mt-6 aspect-[3/2] w-full rounded-xl object-cover"
            />
          </div>
          <dl className="overflow-hidden rounded-xl border border-border bg-card">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-b border-border px-5 py-3.5 last:border-b-0">
                <dt className="text-sm font-bold text-muted-foreground">{k}</dt>
                <dd className="text-sm font-bold text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="soft" title="Our motto and values" intro="The values painted at the school gate guide daily life.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="Motto">{school.motto}</InfoCard>
          {values.map((v) => (
            <InfoCard key={v} title={v}>
              A core value of the Tonga Boys family.
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section title="The School App" intro="The Tonga Boys Senior School App was created by two authors.">
        <AuthorsButton className="w-full sm:w-auto" />
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

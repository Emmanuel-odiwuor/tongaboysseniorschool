import { createFileRoute } from "@tanstack/react-router";

import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { AppBand, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead } from "@/lib/school";

export const Route = createFileRoute("/school-life")({
  head: () =>
    pageHead(
      "School Life",
      "Life at Tonga Boys Senior School: boarding, dormitories, sports, clubs and activities for boys in Grade 10 to 12.",
    ),
  component: SchoolLifePage,
});

const areas = [
  { title: "Boarding", text: "All learners are boarders and live in the school dormitories during the term." },
  { title: "Dormitories", text: "Dorm life builds friendship, responsibility and house pride." },
  { title: "Sports", text: "Games and inter-house competitions keep learners active and united." },
  { title: "Clubs", text: "Clubs and societies let learners explore talents beyond the classroom." },
  { title: "Activities Hub", text: "In the school app, learners join activities, see members and follow leaderboards." },
  { title: "School family", text: "Students, teachers, parents, staff and alumni stay connected through the school app." },
];

function SchoolLifePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="School Life"
        title="Live, learn and grow together"
        intro="A boys' boarding community where class work, dorm life, sports and clubs go hand in hand."
      />

      <Section title="Life at Tonga Boys">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.title} className="overflow-hidden rounded-xl border border-border bg-card">
              <PhotoPlaceholder label={a.title} className="aspect-video rounded-none" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-primary">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

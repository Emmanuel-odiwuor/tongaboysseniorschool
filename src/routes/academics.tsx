import { createFileRoute } from "@tanstack/react-router";

import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { AppBand, InfoCard, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead } from "@/lib/school";

export const Route = createFileRoute("/academics")({
  head: () =>
    pageHead(
      "Academics",
      "Academics at Tonga Boys Senior School: Grade 10 to 12 under Competency Based Education (CBE), with results, homework and notes in the school app.",
    ),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Academics"
        title="Learning for Grade 10 to 12"
        intro="Senior School under Competency Based Education, for learners who join after KJSEA."
      />

      <Section title="Senior School under CBE" intro="Three years of Senior School, from Grade 10 to Grade 12.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="Grade 10">Learners join after KJSEA and settle into Senior School learning.</InfoCard>
          <InfoCard title="Grade 11">Learners build on their chosen learning areas with their teachers.</InfoCard>
          <InfoCard title="Grade 12">The final year of Senior School and preparation for the next step.</InfoCard>
        </div>
      </Section>

      <Section tone="soft" title="Senior School pathways" intro="CBE Senior School learning is organised into pathways. Ask the school office which learning areas are offered.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="STEM">Science, Technology, Engineering and Mathematics.</InfoCard>
          <InfoCard title="Social Sciences">Languages, humanities and business studies.</InfoCard>
          <InfoCard title="Arts and Sports Science">Creative arts, performing arts and sports.</InfoCard>
        </div>
      </Section>

      <Section title="Follow learning in the school app" intro="Teachers, students and parents keep track of school work together.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard title="Results">Students and linked parents see results by subject and term.</InfoCard>
          <InfoCard title="Homework and notes">Teachers share homework and notes with their classes.</InfoCard>
          <InfoCard title="Timetable and attendance">Class timetables and attendance in one place.</InfoCard>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PhotoPlaceholder label="Classroom" />
          <PhotoPlaceholder label="Laboratory" />
          <PhotoPlaceholder label="Library" />
        </div>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

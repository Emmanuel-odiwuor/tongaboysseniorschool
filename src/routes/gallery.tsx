import { createFileRoute } from "@tanstack/react-router";

import gatePhoto from "@/assets/school-gate.webp";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { AppBand, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead } from "@/lib/school";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead("Gallery", "Photo gallery of Tonga Boys Senior School in Suba, Homa Bay County, Kenya."),
  component: GalleryPage,
});

const comingSoon = [
  "Administration block",
  "Classrooms",
  "Laboratory",
  "Library",
  "Dormitories",
  "Dining hall",
  "Sports field",
  "Assembly",
];

function GalleryPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Gallery"
        title="Around the school"
        intro="Photos of Tonga Boys Senior School. More school photos will be added here."
      />

      <Section>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <figure>
              <img
                src={gatePhoto}
                alt="The school gate and sign with the crest and core values"
                width={542}
                height={370}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 text-sm font-bold text-foreground">School gate</figcaption>
            </figure>
          </li>
          {comingSoon.map((label) => (
            <li key={label}>
              <PhotoPlaceholder label={label} />
            </li>
          ))}
        </ul>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

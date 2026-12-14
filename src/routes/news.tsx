import { createFileRoute } from "@tanstack/react-router";

import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { AppBand, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { newsItems, pageHead } from "@/lib/school";

export const Route = createFileRoute("/news")({
  head: () =>
    pageHead("News", "News and updates from Tonga Boys Senior School, Suba, Homa Bay County, Kenya."),
  component: NewsPage,
});

function NewsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="News"
        title="School news"
        intro="Updates for learners, parents, alumni and friends of Tonga Boys Senior School."
      />

      <Section>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((n) => (
            <li key={n.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <PhotoPlaceholder label={n.tag} className="aspect-video rounded-none" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">{n.tag}</p>
                <h2 className="mt-2 text-xl font-bold text-foreground">{n.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Daily school news, notices and the school calendar are shared with the school family inside the school app.
        </p>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

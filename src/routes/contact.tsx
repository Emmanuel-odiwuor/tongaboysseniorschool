import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";

import mapImage from "@/assets/school-map.webp";
import { AppBand, PageHero, Section, SiteLayout } from "@/components/site/SiteLayout";
import { pageHead, school } from "@/lib/school";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Contact Tonga Boys Senior School: call 0722 329 676 or email tongaboys@yahoo.com. Suba, Homa Bay, Nyanza, Kenya.",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        intro="Reach the school office by phone, email or WhatsApp."
      />

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <ul className="space-y-4">
            <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <UserRound aria-hidden className="mt-1 size-6 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Principal</p>
                <p className="text-lg font-bold">{school.principal}</p>
              </div>
            </li>
            <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <MapPin aria-hidden className="mt-1 size-6 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Location</p>
                <p className="text-lg font-bold">{school.location}</p>
              </div>
            </li>
            <li className="flex flex-col gap-3 pt-2">
              <a href={school.phoneHref} className="btn-school w-full">
                <Phone aria-hidden className="size-5 shrink-0" /> Call {school.phone}
              </a>
              <a
                href={school.emailHref}
                className="btn-school w-full [--btn-active:var(--primary)] [--btn-bg:var(--brand-blue)]"
              >
                <Mail aria-hidden className="size-5 shrink-0" />
                <span className="break-all">{school.email}</span>
              </a>
              <a
                href={school.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-school w-full [--btn-bg:var(--whatsapp)]"
              >
                <MessageCircle aria-hidden className="size-5 shrink-0" /> WhatsApp the school
              </a>
            </li>
          </ul>

          <figure className="overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={mapImage}
              alt="Map showing Tonga Boys in Suba, near Sindo and Kwoyo along the C19 road"
              width={652}
              height={200}
              loading="lazy"
              className="w-full object-cover"
            />
            <figcaption className="p-4 text-sm leading-relaxed text-muted-foreground">
              Find us in Suba, Homa Bay County, off the C19 road near Sindo.
            </figcaption>
          </figure>
        </div>
      </Section>

      <AppBand />
    </SiteLayout>
  );
}

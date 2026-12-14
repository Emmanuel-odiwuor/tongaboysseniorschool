import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import crest from "@/assets/crest.webp";

// Mode 2: the school app. It is the school's own single-file app, loaded from this same website
// (saved for offline use) and shown in a frame under the "Back to Public Website" bar.
export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "School App | Tonga Boys Senior School" },
      {
        name: "description",
        content:
          "The Tonga Boys Senior School App: login, dashboards, fees, results, homework, friends, chat, feed, activities and Tonga AI.",
      },
      { property: "og:title", content: "School App | Tonga Boys Senior School" },
      {
        property: "og:description",
        content: "Login to the Tonga Boys Senior School App for students, teachers, parents, staff and alumni.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SchoolAppPage,
});

const APP_FILE = "/school-app/app-shell.txt";

function SchoolAppPage() {
  const [html, setHtml] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    fetch(APP_FILE)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then((text) => {
        if (!cancelled) setHtml(text);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-charcoal px-3 py-2 text-charcoal-foreground">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src={crest}
            alt="Tonga Boys crest"
            width={44}
            height={38}
            className="h-10 w-11 shrink-0 rounded-md bg-card object-contain p-0.5"
          />
          <span className="hidden truncate font-display text-base font-bold sm:block">
            Tonga Boys Senior School App
          </span>
        </div>
        <Link to="/" className="btn-school text-sm">
          <ArrowLeft aria-hidden className="size-4 shrink-0" />
          Back to Public Website
        </Link>
      </header>

      {html ? (
        <iframe title="Tonga Boys Senior School App" srcDoc={html} className="min-h-0 w-full flex-1 border-0" />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
          {failed ? (
            <>
              <p className="text-base font-bold text-foreground">The school app could not open. Please try again.</p>
              <button type="button" className="btn-school" onClick={() => setAttempt((n) => n + 1)}>
                Try again
              </button>
            </>
          ) : (
            <p className="text-base font-bold text-muted-foreground">Opening the school app…</p>
          )}
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import crispinePhoto from "@/assets/crispine.webp";
import emmanuelPhoto from "@/assets/emmanuel.webp";
import { cn } from "@/lib/utils";

const authors = [
  {
    name: "Emmanuel Odiwuor",
    photo: emmanuelPhoto,
    text: "One of the creators of the Tonga Boys Senior School App. He helped design and build this app so students, teachers, parents and staff can learn, connect and manage school life easily in one place.",
  },
  {
    name: "Crispine Yambo",
    photo: crispinePhoto,
    text: "One of the creators of the Tonga Boys Senior School App. He helped build and improve this app so the whole school family can stay connected, informed and organised.",
  },
];

// Used only in the footer and on the About page.
export function AuthorsButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button type="button" className={cn("btn-school text-sm", className)} onClick={() => setOpen(true)}>
        Who Created This App
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Who Created This App"
          className="fixed inset-0 z-100 overflow-y-auto bg-foreground/80 px-3 py-4"
          onClick={() => setOpen(false)}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              className="relative w-full max-w-2xl rounded-2xl bg-card p-5 text-card-foreground shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 inline-flex size-12 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
              >
                <X aria-hidden className="size-5" />
              </button>
              <h2 className="pr-14 text-2xl font-bold text-primary sm:text-3xl">Who Created This App</h2>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {authors.map((a) => (
                  <article
                    key={a.name}
                    className="flex flex-col items-center rounded-xl border border-border bg-background p-5 text-center"
                  >
                    <img
                      src={a.photo}
                      alt={a.name}
                      width={140}
                      height={140}
                      className="size-[120px] rounded-full border-[3px] border-primary object-cover md:size-[140px]"
                    />
                    <h3 className="mt-4 text-xl font-bold">{a.name}</h3>
                    <p className="mt-1 text-sm font-bold uppercase tracking-wide text-brand-blue">
                      Co-Developer &amp; Author
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

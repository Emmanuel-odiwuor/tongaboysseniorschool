import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";

import { cn } from "@/lib/utils";

// The one way from the public website (Mode 1) into the school app (Mode 2).
// It is a link inside this same website, so it also works offline.
export function OpenAppButton({ className, big = false }: { className?: string; big?: boolean }) {
  return (
    <Link
      to="/app"
      className={cn("btn-school", big ? "min-h-14 px-6 text-base sm:text-lg" : "text-sm", className)}
    >
      <LogIn aria-hidden className={big ? "size-5 shrink-0" : "size-4 shrink-0"} />
      Open School App - Login
    </Link>
  );
}

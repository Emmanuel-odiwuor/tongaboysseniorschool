import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

// Grey box standing in for a real school photo the school will add later.
export function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (photo coming soon)`}
      className={cn(
        "flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-xl bg-placeholder p-4 text-center text-placeholder-foreground",
        className,
      )}
    >
      <ImageIcon aria-hidden className="size-8" />
      <span className="text-sm font-bold">{label}</span>
      <span className="text-xs">Photo coming soon</span>
    </div>
  );
}

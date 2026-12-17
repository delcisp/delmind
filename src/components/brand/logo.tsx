import { cn } from "@/lib/utils";

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-[0_4px_16px_color-mix(in_oklab,var(--primary)_22%,transparent)]">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path
            d="M7 3.75h6.25L17.5 8v12.25H7V3.75Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M13 4v4.25h4.25M10 12h5M10 15.5h3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m4.25 7.5.55 1.45L6.25 9.5 4.8 10.05 4.25 11.5 3.7 10.05 2.25 9.5 3.7 8.95 4.25 7.5Z"
            fill="currentColor"
          />
        </svg>
      </div>
      {!compact && (
        <span className="font-display text-[19px] font-bold tracking-[-0.035em]">DelMind</span>
      )}
    </div>
  );
}

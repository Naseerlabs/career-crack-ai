import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  /** color of the wordmark text */
  textClassName?: string;
}

/**
 * Career Crack AI brand lockup.
 * Solid-color geometric mark (no gradients) + wordmark.
 */
export function Logo({
  className,
  showWordmark = true,
  textClassName,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="relative inline-flex size-9 items-center justify-center rounded-xl bg-charcoal shadow-sm">
        {/* cracked "C" mark */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16.5 5.2A7 7 0 1 0 19 12"
            stroke="#76ABAE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M12 3.5v6.2l4.2-2.1"
            stroke="#FF5722"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[17px] font-extrabold tracking-tight text-charcoal",
            textClassName
          )}
        >
          Career<span className="text-orange"> Crack</span> AI
        </span>
      )}
    </div>
  );
}

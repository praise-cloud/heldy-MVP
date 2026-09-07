import { HeartPulse } from "lucide-react";
import { cn } from "cn";

interface LogoProps {
  className?: string;
  /** Show wordmark next to the mark (default true). */
  withText?: boolean;
}

/** Heldy brand mark: teal→blue rounded gradient with a pulse icon. */
export function Logo({ className, withText = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-[10px] bg-gradient-cta shadow-glow-teal"
      >
        <HeartPulse className="size-5 text-[#0A0A0A]" strokeWidth={2.4} />
      </span>
      {withText && (
        <span className="text-lg font-semibold tracking-tight text-white">
          Heldy
        </span>
      )}
    </span>
  );
}
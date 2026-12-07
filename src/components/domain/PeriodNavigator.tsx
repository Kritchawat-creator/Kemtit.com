import { ChevronLeft, ChevronRight } from "@/components/icons/ui-icons";
import Link from "next/link";
import type * as React from "react";
import { cn } from "cn";

type Props = {
  ariaLabel: string;
  label: string;
  labelAction?: React.ReactNode;
  previousHref: string;
  nextHref: string;
  previousLabel: string;
  nextLabel: string;
  currentHref?: string;
  currentLabel?: string;
  showCurrent?: boolean;
  className?: string;
};

/** Presentation-only adjacent-period navigation; callers keep ownership of date semantics. */
export function PeriodNavigator({
  ariaLabel,
  label,
  labelAction,
  previousHref,
  nextHref,
  previousLabel,
  nextLabel,
  currentHref,
  currentLabel,
  showCurrent = false,
  className,
}: Props) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}
    >
      <div className="flex min-w-0 items-center gap-1">
        <Link
          href={previousHref}
          aria-label={previousLabel}
          className="flex size-11 shrink-0 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Link>
        {labelAction ?? (
          <span className="min-w-0 px-1 text-center text-small font-semibold text-text-primary sm:text-base">
            {label}
          </span>
        )}
        <Link
          href={nextHref}
          aria-label={nextLabel}
          className="flex size-11 shrink-0 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
      {showCurrent && currentHref && currentLabel ? (
        <Link
          href={currentHref}
          className="inline-flex min-h-11 items-center rounded-md px-3 text-small font-medium text-brand-700 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          {currentLabel}
        </Link>
      ) : null}
    </nav>
  );
}

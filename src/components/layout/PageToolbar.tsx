import type * as React from "react";
import { cn } from "cn";

type Props = {
  start?: React.ReactNode;
  end?: React.ReactNode;
  className?: string;
};

/** Shared, wrapping row for page-level navigation, filters, period controls and actions. */
export function PageToolbar({ start, end, className }: Props) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-3",
        className,
      )}
    >
      {start ? (
        <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">{start}</div>
      ) : null}
      {end ? <div className="flex min-w-0 flex-wrap items-center gap-2">{end}</div> : null}
    </div>
  );
}

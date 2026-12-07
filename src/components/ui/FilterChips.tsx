import { cn } from "cn";

import { LinkChoiceItems, type LinkChoiceItem } from "./link-choice-items";

type Props = {
  label: string;
  items: LinkChoiceItem[];
  className?: string;
};

/** Compact link chips for a small set of mutually exclusive filters. */
export function FilterChips({ label, items, className }: Props) {
  return (
    <nav
      aria-label={label}
      className={cn("flex min-w-0 flex-wrap items-center gap-1.5", className)}
    >
      <LinkChoiceItems
        items={items}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        activeClassName="bg-brand-50 text-brand-800 ring-1 ring-inset ring-brand-200"
        inactiveClassName="text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
        disabledClassName="cursor-not-allowed text-text-muted"
      />
    </nav>
  );
}

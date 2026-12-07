import { cn } from "cn";

import { LinkChoiceItems, type LinkChoiceItem } from "./link-choice-items";

type Props = {
  label: string;
  items: LinkChoiceItem[];
  scrollable?: boolean;
  className?: string;
};

/** Compact link tabs for changing the primary view of a page. */
export function ViewTabs({ label, items, scrollable = false, className }: Props) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex w-fit max-w-full min-w-0 items-stretch gap-4 border-b border-border",
        scrollable && "overflow-x-auto overscroll-x-contain",
        className,
      )}
    >
      <LinkChoiceItems
        items={items}
        className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border-b-2 px-1 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-600"
        activeClassName="border-brand-600 text-brand-700"
        inactiveClassName="border-transparent text-text-secondary hover:border-border hover:text-text-primary"
        disabledClassName="cursor-not-allowed border-transparent text-text-muted"
      />
    </nav>
  );
}

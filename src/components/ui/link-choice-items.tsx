import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "cn";

export type LinkChoiceItem = {
  key: string;
  href: string;
  label: string;
  active: boolean;
  disabled?: boolean;
  title?: string;
  leading?: ReactNode;
};

export function LinkChoiceItems({
  items,
  className,
  activeClassName,
  inactiveClassName,
  disabledClassName,
}: {
  items: LinkChoiceItem[];
  className: string;
  activeClassName: string;
  inactiveClassName: string;
  disabledClassName: string;
}) {
  return items.map((item) =>
    item.disabled ? (
      <span
        key={item.key}
        aria-disabled="true"
        title={item.title}
        className={cn(className, disabledClassName)}
      >
        {item.leading}
        {item.label}
      </span>
    ) : (
      <Link
        key={item.key}
        href={item.href}
        aria-current={item.active ? "page" : undefined}
        className={cn(className, item.active ? activeClassName : inactiveClassName)}
      >
        {item.leading}
        {item.label}
      </Link>
    ),
  );
}

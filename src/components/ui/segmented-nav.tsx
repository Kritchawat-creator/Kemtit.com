import { Lock } from "@/components/icons/ui-icons";
import { cn } from "cn";
import { LinkChoiceItems, type LinkChoiceItem } from "./link-choice-items";

export type SegmentedNavItem = LinkChoiceItem;

type Props = {
  label: string;
  items: SegmentedNavItem[];
  className?: string;
  scrollable?: boolean;
  fullWidth?: boolean;
};

/**
 * Segmented control แบบลิงก์ (Claude Design 3h/3m): ราง neutral-200 มุม 14px · ตัวเลือก active เป็นการ์ดขาวมุม 10px มีเงา
 * ใช้ลิงก์ + aria-current เพื่อให้ SSR/back-forward ทำงาน (ใช้กับ filter หน้าเป้าหมายและมุมมองปฏิทิน)
 * ตัวเลือก disabled (Claude Design turn 7 "ปี" ล็อก Pro) เป็น span เฉย ๆ ไม่ใช่ลิงก์ ป้องกันคลิกแล้วพังทาง SEO/back-forward
 */
export function SegmentedNav({
  label,
  items,
  className,
  scrollable = false,
  fullWidth = false,
}: Props) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex max-w-full min-w-0 gap-1 rounded-lg border border-border bg-bg-subtle p-1",
        fullWidth ? "w-full" : "w-fit",
        scrollable && "overflow-x-auto overscroll-x-contain",
        className,
      )}
    >
      <LinkChoiceItems
        items={items.map((item) => ({
          ...item,
          leading: item.disabled ? <Lock className="size-3" aria-hidden="true" /> : undefined,
        }))}
        className={cn(
          "flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-sm px-3 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-600 md:min-h-9",
          fullWidth && !scrollable ? "flex-1" : "shrink-0",
          scrollable && "min-w-max whitespace-nowrap",
        )}
        activeClassName="bg-bg-surface text-brand-700 shadow-xs ring-1 ring-border"
        inactiveClassName="text-text-secondary hover:bg-bg-surface hover:text-text-primary"
        disabledClassName="cursor-not-allowed text-text-muted"
      />
    </nav>
  );
}

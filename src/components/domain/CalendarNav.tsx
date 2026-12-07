import { useTranslations } from "next-intl";

import { CALENDAR_VIEWS, shiftCalendarDate, type CalendarView } from "@/core/domain/calendar";
import type { Scope } from "@/core/profile/scope";
import type { ISODate } from "@/lib/date";
import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { ViewTabs } from "@/components/ui/ViewTabs";

export function calendarHref(view: CalendarView, date: ISODate, scope?: Scope) {
  return `/calendar?view=${view}&date=${date}${scope ? `&scope=${scope}` : ""}`;
}

/** View tabs retain link navigation so SSR and browser history remain the source of state. */
export function CalendarViewNav({
  view,
  date,
  scope,
}: {
  view: CalendarView;
  date: ISODate;
  scope?: Scope;
}) {
  const t = useTranslations("calendar");
  return (
    <ViewTabs
      label={t("views.label")}
      items={CALENDAR_VIEWS.map((v) => ({
        key: v,
        href: calendarHref(v, date, scope),
        label: t(`views.${v}`),
        active: view === v,
      }))}
    />
  );
}

type RangeProps = {
  view: CalendarView;
  date: ISODate;
  scope?: Scope;
  today: ISODate;
  label: string;
  className?: string;
};

/** เลื่อนช่วง ‹ › + ป้ายช่วงที่ดู + กลับวันนี้ */
export function CalendarRangeNav({ view, date, scope, today, label, className }: RangeProps) {
  const t = useTranslations("calendar");
  return (
    <PeriodNavigator
      ariaLabel={t("rangeNavigation")}
      label={label}
      previousHref={calendarHref(view, shiftCalendarDate(view, date, -1), scope)}
      nextHref={calendarHref(view, shiftCalendarDate(view, date, 1), scope)}
      previousLabel={t("nav.prev")}
      nextLabel={t("nav.next")}
      currentHref={calendarHref(view, today, scope)}
      currentLabel={t("nav.today")}
      showCurrent={date !== today}
      className={className}
    />
  );
}

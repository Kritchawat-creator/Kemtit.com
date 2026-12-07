import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";

import { calendarRange } from "@/core/domain/calendar";
import { listCalendarEvents } from "@/core/calendar-events/queries";
import {
  listExternalCalendarEventDetails,
  listExternalCalendarOperations,
  listExternalCalendarConnections,
} from "@/core/calendar-integrations/queries";
import type { AppLocale } from "@/i18n/config";
import { addMonthsISO, isISODate, todayBkk } from "@/lib/date";
import { formatDate } from "@/lib/format";
import { EventManager } from "@/components/calendar/EventManager";
import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("calendarEvents");
  return { title: t("title") };
}

export default async function CalendarEventsPage({ searchParams }: PageProps<"/calendar/events">) {
  const params = await searchParams;
  const today = todayBkk();
  const date = typeof params.date === "string" && isISODate(params.date) ? params.date : today;
  const range = calendarRange("month", date);
  const previousMonth = addMonthsISO(range.from, -1);
  const nextMonth = addMonthsISO(range.from, 1);
  const locale = (await getLocale()) as AppLocale;
  const [t, calendarT, events, connections, operations] = await Promise.all([
    getTranslations("calendarEvents"),
    getTranslations("calendar"),
    listCalendarEvents(range.from, range.to),
    listExternalCalendarConnections(),
    listExternalCalendarOperations(20),
  ]);
  const sourceIds = [...new Set(events.flatMap((event) => event.external_source_id ?? []))];
  const externalDetails = sourceIds.length ? await listExternalCalendarEventDetails(sourceIds) : [];
  const monthLabel = formatDate(date, "monthYear", locale);

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
        toolbarStart={
          <PeriodNavigator
            ariaLabel={t("dateLabel")}
            label={monthLabel}
            previousHref={`/calendar/events?date=${previousMonth}`}
            nextHref={`/calendar/events?date=${nextMonth}`}
            previousLabel={calendarT("nav.prev")}
            nextLabel={calendarT("nav.next")}
            currentHref={`/calendar/events?date=${today}`}
            currentLabel={calendarT("nav.today")}
            showCurrent={date.slice(0, 7) !== today.slice(0, 7)}
          />
        }
        toolbarEnd={
          <Button variant="outline" asChild>
            <Link href={`/calendar?view=month&date=${date}`}>{calendarT("title")}</Link>
          </Button>
        }
      />
      <EventManager
        date={date}
        events={events}
        connections={connections}
        externalDetails={externalDetails}
        operations={operations}
      />
    </>
  );
}

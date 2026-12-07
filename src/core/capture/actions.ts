"use server";

import { z } from "zod";

import { createCalendarEvent } from "@/core/calendar-events/actions";
import { DOMAINS } from "@/core/domain/domains";
import { createFinanceBill, createFinanceTransaction } from "@/core/finance/actions";
import { createGoal } from "@/core/goals/actions";
import { createHabit } from "@/core/habits/actions";
import { createNote } from "@/core/notes/actions";
import { fail, zodFail, type ActionResult } from "@/core/shared/result";
import { createTask } from "@/core/tasks/actions";
import { matchesCalendarCaptureTaskSnapshot } from "@/core/capture/calendar-schedule";
import { isISODate, type ISODate } from "@/lib/date";
import { createServerSupabase } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const isoDate = z.string().refine(isISODate, { error: "invalidDate" });
const title = z.string().trim().min(1, { error: "required" }).max(200, { error: "tooLong" });
const requestId = z.uuid({ error: "validation" });
const eventTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { error: "invalidTime" }).nullable().optional();
const calendarTaskSchedule = z.object({
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { error: "invalidTime" }),
  durationMinutes: z.number().int().min(15).max(480).multipleOf(15),
}).superRefine((value, ctx) => {
  const [hour, minute] = value.startTime.split(":").map(Number);
  if (minute % 15 !== 0) {
    ctx.addIssue({ code: "custom", path: ["startTime"], message: "invalidTime" });
  }
  if (hour * 60 + minute + value.durationMinutes >= 24 * 60) {
    ctx.addIssue({ code: "custom", path: ["durationMinutes"], message: "invalidTimeRange" });
  }
});

const confirmCaptureSchema = z.discriminatedUnion("kind", [
  z.object({
    requestId,
    kind: z.literal("task"),
    title,
    domain: z.enum(DOMAINS),
    dueDate: isoDate,
    estimatedMinutes: z.number().int().min(1).max(1440).nullable().optional(),
    priority: z.enum(["high", "normal", "low"]).optional(),
    goalId: z.uuid().nullable().optional(),
    projectId: z.uuid().nullable().optional(),
    schedule: calendarTaskSchedule.optional(),
  }).superRefine((value, ctx) => {
    if (
      value.schedule &&
      value.estimatedMinutes != null &&
      value.estimatedMinutes !== value.schedule.durationMinutes
    ) {
      ctx.addIssue({ code: "custom", path: ["estimatedMinutes"], message: "invalidTimeRange" });
    }
  }),
  z.object({
    requestId,
    kind: z.literal("goal"),
    title: title.max(120, { error: "tooLong" }),
    domain: z.enum(DOMAINS),
    periodStart: isoDate,
  }),
  z.object({
    requestId,
    kind: z.literal("habit"),
    title: title.max(160, { error: "tooLong" }),
    domain: z.enum(DOMAINS),
    cadence: z.enum(["daily", "weekly"]),
    targetPerWeek: z.number().int().min(1).max(7),
  }),
  z.object({
    requestId,
    kind: z.literal("event"),
    title,
    eventDate: isoDate,
    allDay: z.boolean().default(true),
    startTime: eventTime,
    endTime: eventTime,
  }).superRefine((value, ctx) => {
    if (value.allDay) return;
    if (!value.startTime || !value.endTime) {
      ctx.addIssue({ code: "custom", path: [!value.startTime ? "startTime" : "endTime"], message: "required" });
    } else if (value.endTime <= value.startTime) {
      ctx.addIssue({ code: "custom", path: ["endTime"], message: "invalidTimeRange" });
    }
  }),
  z.object({
    requestId,
    kind: z.literal("bill"),
    title,
    amount: z.number().min(0).nullable(),
    dueDate: isoDate,
    recurrence: z.enum(["none", "monthly"]).default("none"),
  }),
  z.object({
    requestId,
    kind: z.literal("expense"),
    title,
    amount: z.number({ error: "positive" }).positive({ error: "positive" }),
    occurredOn: isoDate,
  }),
  z.object({
    requestId,
    kind: z.literal("note"),
    title,
  }),
]);

type CapturedKind = "task" | "goal" | "habit" | "event" | "bill" | "expense" | "note";
type CapturedResult = { kind: CapturedKind; id: string; taskUpdatedAt?: string };
type ConfirmCaptureInput = z.infer<typeof confirmCaptureSchema>;
type ScheduledTaskIntent = Extract<ConfirmCaptureInput, { kind: "task" }> & {
  schedule: NonNullable<Extract<ConfirmCaptureInput, { kind: "task" }>["schedule"]>;
};

type CompletionRow = {
  status: string;
  entity_type: string | null;
  entity_id: string | null;
};

function hasScheduledTaskIntent(input: ConfirmCaptureInput): input is ScheduledTaskIntent {
  return input.kind === "task" && input.schedule !== undefined;
}

function isCapturedKind(value: string | null): value is CapturedKind {
  return (
    value === "task" ||
    value === "goal" ||
    value === "habit" ||
    value === "event" ||
    value === "bill" ||
    value === "expense" ||
    value === "note"
  );
}

function completedResult(
  row: CompletionRow | null,
): ActionResult<{ kind: CapturedKind; id: string }> | null {
  if (row?.status === "completed" && isCapturedKind(row.entity_type) && row.entity_id) {
    return { ok: true, data: { kind: row.entity_type, id: row.entity_id } };
  }
  return null;
}

function revalidateCapturedPaths(kind: CapturedKind) {
  const paths: Record<CapturedKind, string[]> = {
    task: ["/today", "/calendar", "/goals", "/tasks", "/inbox"],
    goal: ["/goals", "/today", "/dashboard"],
    habit: ["/life", "/today", "/insights"],
    event: ["/calendar", "/today"],
    bill: ["/finance", "/today", "/calendar"],
    expense: ["/finance", "/insights"],
    note: ["/inbox", "/insights"],
  };

  for (const path of paths[kind]) revalidatePath(path);
}

function completedAndRevalidated(
  row: CompletionRow | null,
): ActionResult<{ kind: CapturedKind; id: string }> | null {
  const completed = completedResult(row);
  if (completed?.ok) revalidateCapturedPaths(completed.data.kind);
  return completed;
}

async function withCapturedTaskUpdatedAt(
  supabase: Awaited<ReturnType<typeof createServerSupabase>>,
  result: ActionResult<{ kind: CapturedKind; id: string }>,
  userId: string,
  intent: ScheduledTaskIntent,
): Promise<ActionResult<CapturedResult>> {
  if (!result.ok || result.data.kind !== "task") return result;
  const { data, error } = await supabase
    .from("tasks")
    .select("created_at,updated_at,title,due_date,planned_date,deadline,domain,priority,estimated_minutes,goal_id,project_id")
    .eq("id", result.data.id)
    .eq("user_id", userId)
    .maybeSingle();
  if (error || !data) return fail("generic");
  if (
    !matchesCalendarCaptureTaskSnapshot(
      {
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        title: data.title,
        dueDate: data.due_date,
        plannedDate: data.planned_date,
        deadline: data.deadline,
        domain: data.domain,
        priority: data.priority,
        estimatedMinutes: data.estimated_minutes,
        goalId: data.goal_id,
        projectId: data.project_id,
      },
      {
        title: intent.title,
        plannedDate: intent.dueDate as ISODate,
        domain: intent.domain,
        priority: intent.priority ?? "normal",
        durationMinutes: intent.schedule.durationMinutes,
        goalId: intent.goalId ?? null,
        projectId: intent.projectId ?? null,
      },
    )
  ) {
    return fail("captureTaskChanged");
  }
  return { ...result, data: { ...result.data, taskUpdatedAt: data.updated_at } };
}

export async function confirmQuickCapture(
  input: unknown,
): Promise<ActionResult<CapturedResult>> {
  const parsed = confirmCaptureSchema.safeParse(input);
  if (!parsed.success) return zodFail(parsed.error);

  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail("unauthorized");

  const { data: existing, error: readError } = await supabase
    .from("capture_confirmations")
    .select("status, entity_type, entity_id")
    .eq("request_id", parsed.data.requestId)
    .maybeSingle();

  if (readError) return fail("generic");

  const existingCompleted = completedAndRevalidated(existing);
  if (existingCompleted) {
    return hasScheduledTaskIntent(parsed.data)
      ? withCapturedTaskUpdatedAt(supabase, existingCompleted, user.id, parsed.data)
      : existingCompleted;
  }

  if (existing?.status === "pending" && existing.entity_type && existing.entity_id) {
    const { data: recovered, error: recoveryError } = await supabase
      .from("capture_confirmations")
      .update({ status: "completed" })
      .eq("request_id", parsed.data.requestId)
      .eq("status", "pending")
      .eq("entity_id", existing.entity_id)
      .select("status, entity_type, entity_id")
      .maybeSingle();

    if (recoveryError) return fail("generic");
    const recoveredResult = completedAndRevalidated(recovered) ?? fail("capturePending");
    return hasScheduledTaskIntent(parsed.data) && recoveredResult.ok
      ? withCapturedTaskUpdatedAt(supabase, recoveredResult, user.id, parsed.data)
      : recoveredResult;
  }

  if (existing?.status === "pending") return fail("capturePending");

  const { data: claim, error: claimError } = await supabase
    .from("capture_confirmations")
    .insert({
      user_id: user.id,
      request_id: parsed.data.requestId,
      status: "pending",
    })
    .select("id")
    .maybeSingle();

  if (claimError || !claim) {
    const { data: concurrent } = await supabase
      .from("capture_confirmations")
      .select("status, entity_type, entity_id")
      .eq("request_id", parsed.data.requestId)
      .maybeSingle();

    const concurrentCompleted = completedAndRevalidated(concurrent);
    if (concurrentCompleted) {
      return hasScheduledTaskIntent(parsed.data)
        ? withCapturedTaskUpdatedAt(supabase, concurrentCompleted, user.id, parsed.data)
        : concurrentCompleted;
    }
    return fail("capturePending");
  }

  let created: ActionResult<{ id: string }>;
  const entityType: CapturedKind = parsed.data.kind;

  if (parsed.data.kind === "task") {
    created = await createTask({
      title: parsed.data.title,
      dueDate: parsed.data.dueDate,
      plannedDate: parsed.data.dueDate,
      deadline: null,
      domain: parsed.data.domain,
      recurrence: "none",
      weekdays: [],
      goalId: parsed.data.goalId ?? null,
      projectId: parsed.data.projectId ?? null,
      priority: parsed.data.priority ?? "normal",
      estimatedMinutes: parsed.data.schedule?.durationMinutes ?? parsed.data.estimatedMinutes ?? null,
      notes: null,
    });
  } else if (parsed.data.kind === "habit") {
    created = await createHabit({
      title: parsed.data.title,
      domain: parsed.data.domain,
      cadence: parsed.data.cadence,
      targetPerWeek: parsed.data.targetPerWeek,
      goalId: null,
      estimatedMinutes: null,
    });
  } else if (parsed.data.kind === "goal") {
    created = await createGoal({
      title: parsed.data.title,
      periodType: "month",
      periodStart: parsed.data.periodStart,
      domain: parsed.data.domain,
      goalKind: "execution",
      parentId: null,
    });
  } else if (parsed.data.kind === "event") {
    created = await createCalendarEvent({
      title: parsed.data.title,
      eventDate: parsed.data.eventDate,
      allDay: parsed.data.allDay,
      startTime: parsed.data.allDay ? null : (parsed.data.startTime ?? null),
      endTime: parsed.data.allDay ? null : (parsed.data.endTime ?? null),
      notes: null,
    });
  } else if (parsed.data.kind === "bill") {
    created = await createFinanceBill({
      title: parsed.data.title,
      amount: parsed.data.amount,
      dueDate: parsed.data.dueDate,
      recurrence: parsed.data.recurrence,
      notes: null,
    });
  } else if (parsed.data.kind === "expense") {
    created = await createFinanceTransaction({
      transactionType: "expense",
      title: parsed.data.title,
      amount: parsed.data.amount,
      occurredOn: parsed.data.occurredOn,
      category: null,
      notes: null,
    });
  } else {
    created = await createNote({
      title: parsed.data.title,
      body: null,
    });
  }

  if (!created.ok) {
    await supabase
      .from("capture_confirmations")
      .delete()
      .eq("request_id", parsed.data.requestId)
      .eq("status", "pending")
      .is("entity_id", null);
    return created;
  }

  const { data: staged, error: stageError } = await supabase
    .from("capture_confirmations")
    .update({
      entity_type: entityType,
      entity_id: created.data.id,
    })
    .eq("request_id", parsed.data.requestId)
    .eq("status", "pending")
    .is("entity_id", null)
    .select("id")
    .maybeSingle();

  if (stageError || !staged) {
    console.error("[capture] failed to stage canonical entity", {
      code: stageError?.code,
      requestId: parsed.data.requestId,
      entityType,
      entityId: created.data.id,
    });
    return fail("generic");
  }

  const { data: finalized, error: finalizeError } = await supabase
    .from("capture_confirmations")
    .update({ status: "completed" })
    .eq("request_id", parsed.data.requestId)
    .eq("status", "pending")
    .eq("entity_id", created.data.id)
    .select("status, entity_type, entity_id")
    .maybeSingle();

  if (finalizeError) {
    console.error("[capture] failed to finalize confirmation", {
      code: finalizeError.code,
      requestId: parsed.data.requestId,
      entityType,
      entityId: created.data.id,
    });
    return fail("generic");
  }

  const completed = completedAndRevalidated(finalized) ?? fail("generic");
  return hasScheduledTaskIntent(parsed.data) && completed.ok
    ? withCapturedTaskUpdatedAt(supabase, completed, user.id, parsed.data)
    : completed;
}

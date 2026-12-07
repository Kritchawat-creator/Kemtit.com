import type { CaptureProposal } from "@/core/capture/parse";
import type { Domain } from "@/core/domain/domains";
import type { TaskPriority } from "@/core/tasks/schema";
import type { ISODate } from "@/lib/date";

export type ConfirmCapturePayload =
  | {
      requestId: string;
      kind: "task";
      title: string;
      domain: Domain;
      dueDate: ISODate;
      estimatedMinutes: number | null;
      priority?: TaskPriority;
      goalId?: string | null;
      projectId?: string | null;
      schedule?: { startTime: string; durationMinutes: number };
    }
  | {
      requestId: string;
      kind: "habit";
      title: string;
      domain: Domain;
      cadence: "daily" | "weekly";
      targetPerWeek: number;
    }
  | {
      requestId: string;
      kind: "goal";
      title: string;
      domain: Domain;
      periodStart: ISODate;
    }
  | {
      requestId: string;
      kind: "event";
      title: string;
      eventDate: ISODate;
      allDay: boolean;
      startTime: string | null;
      endTime: string | null;
    }
  | {
      requestId: string;
      kind: "bill";
      title: string;
      amount: number | null;
      dueDate: ISODate;
      recurrence: "none" | "monthly";
    }
  | {
      requestId: string;
      kind: "expense";
      title: string;
      amount: number;
      occurredOn: ISODate;
    }
  | {
      requestId: string;
      kind: "note";
      title: string;
    };

type TaskCaptureDetails = {
  priority: TaskPriority;
  goalId: string | null;
  projectId: string | null;
  schedule: { startTime: string; durationMinutes: number };
};

export function buildConfirmCapturePayload(
  proposal: CaptureProposal,
  requestId: string,
  today: ISODate,
  taskDetails?: TaskCaptureDetails,
): ConfirmCapturePayload | null {
  switch (proposal.kind) {
    case "task":
      return {
        requestId,
        kind: "task",
        title: proposal.title,
        domain: proposal.domain,
        dueDate: proposal.dueDate ?? today,
        estimatedMinutes: taskDetails?.schedule.durationMinutes ?? proposal.estimatedMinutes,
        ...(taskDetails
          ? {
              priority: taskDetails.priority,
              goalId: taskDetails.goalId,
              projectId: taskDetails.projectId,
              schedule: taskDetails.schedule,
            }
          : {}),
      };
    case "habit":
      return {
        requestId,
        kind: "habit",
        title: proposal.title,
        domain: proposal.domain,
        cadence: proposal.cadence ?? "daily",
        targetPerWeek: proposal.targetPerWeek ?? 7,
      };
    case "goal":
      return {
        requestId,
        kind: "goal",
        title: proposal.title,
        domain: proposal.domain,
        periodStart: proposal.periodStart ?? today,
      };
    case "event":
      if (proposal.eventAllDay === null) return null;
      if (
        !proposal.eventAllDay &&
        (!proposal.eventStartTime ||
          !proposal.eventEndTime ||
          proposal.eventEndTime <= proposal.eventStartTime)
      ) {
        return null;
      }
      return {
        requestId,
        kind: "event",
        title: proposal.title,
        eventDate: proposal.dueDate ?? today,
        allDay: proposal.eventAllDay,
        startTime: proposal.eventAllDay ? null : proposal.eventStartTime,
        endTime: proposal.eventAllDay ? null : proposal.eventEndTime,
      };
    case "bill":
      return {
        requestId,
        kind: "bill",
        title: proposal.title,
        amount: proposal.amount,
        dueDate: proposal.dueDate ?? today,
        recurrence: proposal.recurrence ?? "none",
      };
    case "expense":
      if (proposal.amount === null || proposal.amount <= 0) return null;
      return {
        requestId,
        kind: "expense",
        title: proposal.title,
        amount: proposal.amount,
        occurredOn: proposal.dueDate ?? today,
      };
    case "note":
      return {
        requestId,
        kind: "note",
        title: proposal.title,
      };
    default: {
      const unreachableKind: never = proposal.kind;
      return unreachableKind;
    }
  }
}

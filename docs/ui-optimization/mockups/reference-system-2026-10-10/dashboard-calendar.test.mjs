import test from "node:test";
import assert from "node:assert/strict";
import { handleDashboardCalendar, renderDashboardCalendar } from "./dashboard-calendar.mjs";
import { resetState, sampleState, STORAGE_KEY, loadState } from "./data.mjs";

function testContext(state) {
  return {
    state,
    esc: (value) => String(value ?? "").replace(/[&<>\"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[char]),
    icon: () => "<svg aria-hidden=\"true\"></svg>",
    dateLabel: (date) => date,
    money: (amount) => `${Number(amount).toLocaleString("th-TH")} บาท`,
    header: (title) => `<header><h1>${title}</h1></header>`,
  };
}

function withMemoryStorage(run) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const values = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key),
    },
  });
  try {
    run(values);
  } finally {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  }
}

test("empty calendar slot opens a task draft with its date and time and writes no record", () => {
  const state = structuredClone(sampleState);
  const initialTasks = structuredClone(state.tasks);
  const calls = [];
  const ctx = {
    state,
    capture: (...args) => calls.push(args),
    update: () => { throw new Error("slot selection must not update state"); },
  };
  const handled = handleDashboardCalendar("calendar-add-task", {
    dataset: { date: "2026-10-12", time: "10:30" },
  }, ctx);

  assert.equal(handled, true);
  assert.deepEqual(calls, [["task", { date: "2026-10-12", time: "10:30" }]]);
  assert.deepEqual(state.tasks, initialTasks);
});

test("invalid calendar slot input is ignored", () => {
  const calls = [];
  const ctx = {
    state: structuredClone(sampleState),
    capture: (...args) => calls.push(args),
    update: () => { throw new Error("invalid slot must not update state"); },
  };
  const invalidSlots = [
    { date: "2026-02-30", time: "10:30" },
    { date: "2026-10-12", time: "24:00" },
    { date: "2026-10-12", time: "10:15" },
    { date: "not-a-date", time: "10:30" },
  ];

  for (const dataset of invalidSlots) {
    assert.equal(handleDashboardCalendar("calendar-add-task", { dataset }, ctx), true);
  }
  assert.deepEqual(calls, []);
});

test("day calendar renders linked block/task once and keeps all-day and due-date rows visible", () => {
  const state = structuredClone(sampleState);
  state.calendarView = "day";
  state.tasks.push({
    id: "task-all-day",
    title: "ทบทวนเป้าหมายประจำวัน",
    date: state.date,
    dueDate: "",
    time: "",
    duration: 0,
    domain: "growth",
    status: "open",
    priority: false,
    projectId: null,
    goalId: null,
  });
  state.bills.push({ id: "bill-today", title: "ค่าบริการรายเดือน", amount: 0.5, dueDate: state.date, paid: false });

  const markup = renderDashboardCalendar("calendar", testContext(state));
  const linkedTaskEntries = markup.match(/data-calendar-entry="task-proposal"/g) || [];

  assert.equal(linkedTaskEntries.length, 1);
  assert.match(markup, /ช่วงเวลาของงาน · เส้นตายงาน/);
  assert.match(markup, /ทบทวนเป้าหมายประจำวัน/);
  assert.match(markup, /ค่าบริการรายเดือน/);
});

test("deadline-only and differently scheduled tasks appear once as all-day deadline entries", () => {
  const state = structuredClone(sampleState);
  state.date = "2026-10-11";
  state.calendarView = "day";
  const scheduledTask = {
    id: "task-scheduled-deadline",
    title: "ส่งแบบร่างฉบับสุดท้าย",
    date: "2026-10-10",
    dueDate: "2026-10-11",
    time: "15:00",
    duration: 45,
    domain: "work",
    status: "open",
    priority: false,
    projectId: null,
    goalId: "goal-work",
  };
  state.tasks.push(scheduledTask);
  state.blocks.push({ id: "block-scheduled-deadline", taskId: scheduledTask.id, title: scheduledTask.title, date: scheduledTask.date, time: scheduledTask.time, duration: scheduledTask.duration });

  const markup = renderDashboardCalendar("calendar", testContext(state));
  for (const taskId of ["task-week-review", "task-scheduled-deadline"]) {
    const entries = markup.match(new RegExp(`data-calendar-entry="${taskId}"`, "g")) || [];
    assert.equal(entries.length, 1, `${taskId} should appear once on its deadline date`);
  }
  assert.match(markup, /เส้นตายงาน/);
  assert.equal(documentText(markup, /id="day-agenda-title">(\d+) รายการ/), 3);
  assert.equal(scheduledTask.date, "2026-10-10");
  assert.equal(scheduledTask.dueDate, "2026-10-11");
  assert.equal(scheduledTask.domain, "work");
});

test("new and reset sample use day mode; v1 storage migrates while preserving task records", () => {
  assert.equal(sampleState.calendarView, "day");

  withMemoryStorage((values) => {
    const legacyKey = STORAGE_KEY.replace(/-v2$/, "-v1");
    const legacy = structuredClone(sampleState);
    legacy.calendarView = "month";
    legacy.tasks.push({ id: "task-preserve", title: "รายการที่บันทึกไว้", date: legacy.date });
    values.set(legacyKey, JSON.stringify({ version: 1, state: legacy }));

    const migrated = loadState();
    assert.equal(migrated.calendarView, "day");
    assert.ok(migrated.tasks.some((task) => task.id === "task-preserve"));
    assert.equal(JSON.parse(values.get(STORAGE_KEY)).version, 2);
    assert.ok(JSON.parse(values.get(STORAGE_KEY)).state.tasks.some((task) => task.id === "task-preserve"));

    assert.equal(resetState().calendarView, "day");
    assert.equal(values.has(STORAGE_KEY), false);
    assert.equal(values.has(legacyKey), false);
  });
});

function documentText(markup, pattern) {
  const match = markup.match(pattern);
  return match ? Number(match[1]) : null;
}

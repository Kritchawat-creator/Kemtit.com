import test from "node:test";
import assert from "node:assert/strict";
import { handleOperations } from "./operations.mjs";

function makeState() {
  return {
    date: "2026-10-10",
    tasks: [{
      id: "task-stable",
      title: "เตรียม <กำหนดการ>",
      date: "2026-10-10",
      dueDate: "2026-10-17",
      time: "09:30",
      duration: 60,
      goalId: null,
      projectId: null,
      priority: true,
      status: "open",
    }],
    blocks: [{
      id: "block-stable",
      taskId: "task-stable",
      title: "เตรียม <กำหนดการ>",
      date: "2026-10-10",
      time: "09:30",
      duration: 60,
    }],
    goals: [],
    projects: [],
  };
}

function createTestContext(state) {
  const calls = { dialog: null, confirmation: null, notices: [] };
  const context = {
    state,
    esc: (value) => String(value ?? "").replace(/[&<>\"]/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
    })[char]),
    dateLabel: (date) => date,
    money: (amount) => `${Number(amount)} บาท`,
    offsetDate: (date) => date,
    header: (title) => `<header>${title}</header>`,
    update: (mutate) => mutate(state),
    navigate: () => {},
    notify: (message) => calls.notices.push(message),
    openDialog: (dialog) => { calls.dialog = dialog; },
    capture: () => {},
    confirm: (confirmation) => { calls.confirmation = confirmation; },
  };
  return { context, calls };
}

function formData(values) {
  return { get: (name) => Object.hasOwn(values, name) ? values[name] : null };
}

function openTaskEditor(state, context) {
  assert.equal(handleOperations("ops-edit-task", { dataset: { id: "task-stable" } }, context), true);
}

test("task edit review shows escaped before-and-after values and updates the same task and block", () => {
  const state = makeState();
  const originalTask = structuredClone(state.tasks[0]);
  const originalBlock = structuredClone(state.blocks[0]);
  const { context, calls } = createTestContext(state);

  openTaskEditor(state, context);
  calls.dialog.onSubmit(formData({
    date: "2026-10-10",
    dueDate: "2026-10-17",
    time: "10:30",
    duration: "35",
    goalId: "",
    projectId: "",
  }));

  const review = calls.confirmation.body;
  assert.match(review, /เตรียม &lt;กำหนดการ&gt;/);
  assert.match(review, /เวลาเริ่ม: 09:30 → 10:30/);
  assert.match(review, /ระยะเวลา: 60 นาที → 35 นาที/);
  assert.match(review, /ความสำคัญ: สำคัญ → ไม่สำคัญ/);
  assert.doesNotMatch(review, /เตรียม <กำหนดการ>/);
  assert.deepEqual(state.tasks[0], originalTask);
  assert.deepEqual(state.blocks[0], originalBlock);

  calls.confirmation.onConfirm();

  assert.equal(state.tasks.length, 1);
  assert.equal(state.tasks[0].id, originalTask.id);
  assert.equal(state.tasks[0].status, originalTask.status);
  assert.equal(state.tasks[0].dueDate, originalTask.dueDate);
  assert.equal(state.tasks[0].time, "10:30");
  assert.equal(state.tasks[0].duration, 35);
  assert.equal(state.tasks[0].priority, false);
  assert.equal(state.blocks.length, 1);
  assert.equal(state.blocks[0].id, originalBlock.id);
  assert.equal(state.blocks[0].taskId, originalTask.id);
  assert.equal(state.blocks[0].time, "10:30");
  assert.equal(state.blocks[0].duration, 35);
  assert.equal(state.blocks[0].date, "2026-10-10");
});

test("cancelling a task edit review leaves the task and linked block unchanged", () => {
  const state = makeState();
  const originalState = structuredClone(state);
  const { context, calls } = createTestContext(state);

  openTaskEditor(state, context);
  calls.dialog.onSubmit(formData({
    date: "2026-10-11",
    dueDate: "2026-10-17",
    time: "11:00",
    duration: "45",
    goalId: "",
    projectId: "",
  }));

  assert.equal(typeof calls.confirmation.onConfirm, "function");
  assert.deepEqual(state, originalState);
  assert.deepEqual(calls.notices, []);
});

test("time block review labels an absent deadline as no deadline and cancellation writes nothing", () => {
  const state = makeState();
  delete state.tasks[0].dueDate;
  const originalState = structuredClone(state);
  const { context, calls } = createTestContext(state);

  assert.equal(handleOperations("ops-timeblock-task", { dataset: { id: "task-stable" } }, context), true);
  assert.match(calls.dialog.body, /เส้นตายเดิม: ไม่มีกำหนด/);
  calls.dialog.onSubmit(formData({ date: "2026-10-11", time: "10:30", duration: "45" }));

  assert.match(calls.confirmation.body, /เส้นตายคงเดิม: ไม่มีกำหนด/);
  assert.doesNotMatch(calls.confirmation.body, /เส้นตายคงเดิม: ยังไม่วางแผน/);
  assert.deepEqual(state, originalState);
  assert.equal(typeof calls.confirmation.onConfirm, "function");
});

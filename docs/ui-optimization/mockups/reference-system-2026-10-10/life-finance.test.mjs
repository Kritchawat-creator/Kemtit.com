import assert from "node:assert/strict";
import test from "node:test";
import { JSDOM } from "jsdom";
import { handleLifeFinance, renderLifeFinance } from "./life-finance.mjs";

const initialState = (overrides = {}) => ({
  date: "2026-10-10",
  financeMonth: "2026-09",
  financeTab: "overview",
  tasks: [],
  events: [],
  blocks: [],
  goals: [],
  habits: [],
  bills: [],
  transactions: [],
  notes: [],
  projects: [],
  budget: 18000,
  budgets: { "2026-10": 18000 },
  reviewNote: "",
  profile: { name: "คุณเมย์", mode: "professional" },
  ...overrides,
});

function createContext(state) {
  const dialogs = [];
  const confirmations = [];
  const notifications = [];
  const context = {
    state,
    esc: (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]),
    icon: () => "<svg aria-hidden=\"true\"></svg>",
    dateLabel: (date, format = "long") => `${date}|${format}`,
    money: (amount) => `฿${Number(amount).toFixed(2)}`,
    offsetDate: (date) => date,
    header: (title) => `<header>${title}</header>`,
    update: (mutator) => mutator(state),
    navigate: () => {},
    notify: (message) => notifications.push(message),
    openDialog: (config) => dialogs.push(config),
    capture: () => {},
    confirm: (config) => confirmations.push(config),
  };
  return { context, dialogs, confirmations, notifications };
}

function withDom(run) {
  const dom = new JSDOM("<!doctype html><html><body></body></html>");
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  const previousFormData = Object.getOwnPropertyDescriptor(globalThis, "FormData");
  Object.defineProperty(globalThis, "document", { configurable: true, writable: true, value: dom.window.document });
  Object.defineProperty(globalThis, "FormData", { configurable: true, writable: true, value: dom.window.FormData });
  try {
    return run(dom.window.document);
  } finally {
    dom.window.close();
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument);
    else delete globalThis.document;
    if (previousFormData) Object.defineProperty(globalThis, "FormData", previousFormData);
    else delete globalThis.FormData;
  }
}

function mountForm(document, fields, id = "test-form") {
  const form = document.createElement("form");
  form.id = id;
  for (const field of fields) {
    const control = document.createElement(field.tag || "input");
    control.name = field.name;
    if (control instanceof document.defaultView.HTMLInputElement) {
      control.type = field.type || "text";
      if (field.min !== undefined) control.min = String(field.min);
      if (field.step !== undefined) control.step = String(field.step);
      if (field.required) control.required = true;
    }
    control.value = field.value ?? "";
    form.append(control);
  }
  const button = document.createElement("button");
  button.type = "button";
  form.append(button);
  document.body.append(form);
  return { form, button };
}

function formDataFrom(document, fields) {
  const { form } = mountForm(document, fields);
  return new document.defaultView.FormData(form);
}

test("monthly budget calls native validation and blocks an invalid required field", () => withDom((document) => {
  const state = initialState();
  const before = structuredClone(state.budgets);
  const harness = createContext(state);
  const { form, button } = mountForm(document, [{ name: "budget", type: "number", value: "", min: 0, required: true }], "lf-budget-form");
  let validationCalls = 0;
  form.reportValidity = () => { validationCalls += 1; return false; };

  assert.equal(handleLifeFinance("lf-save-budget", button, harness.context), true);
  assert.equal(validationCalls, 1);
  assert.equal(harness.confirmations.length, 0);
  assert.deepEqual(state.budgets, before);
}));

test("monthly budget rejects blank, negative, and non-finite values even when native validation passes", () => withDom((document) => {
  for (const value of ["", "-1", "NaN", "Infinity"]) {
    const state = initialState();
    const before = structuredClone(state.budgets);
    const harness = createContext(state);
    const { form, button } = mountForm(document, [{ name: "budget", value }], "lf-budget-form");
    form.reportValidity = () => true;

    assert.equal(handleLifeFinance("lf-save-budget", button, harness.context), true);
    assert.equal(harness.confirmations.length, 0, `value ${JSON.stringify(value)} must not be confirmed`);
    assert.equal(harness.notifications.length, 1);
    assert.deepEqual(state.budgets, before);
  }
}));

test("an explicit zero monthly budget is reviewed before saving only to its selected month", () => withDom((document) => {
  const state = initialState();
  const harness = createContext(state);
  const { form, button } = mountForm(document, [{ name: "budget", type: "number", value: "0", min: 0, step: "0.01", required: true }], "lf-budget-form");
  form.reportValidity = () => true;

  handleLifeFinance("lf-save-budget", button, harness.context);

  assert.equal(harness.confirmations.length, 1);
  assert.match(harness.confirmations[0].body, /฿0\.00/);
  assert.equal(state.budgets["2026-09"], undefined);
  harness.confirmations[0].onConfirm();
  assert.equal(state.budgets["2026-09"], 0);
  assert.equal(state.budgets["2026-10"], 18000);
  assert.equal(state.budget, 18000);
}));

test("new transaction date follows the selected finance month and clamps short months", () => {
  for (const [date, financeMonth, expected] of [
    ["2026-10-10", "2026-09", "2026-09-10"],
    ["2026-01-31", "2026-02", "2026-02-28"],
  ]) {
    const harness = createContext(initialState({ date, financeMonth }));
    assert.equal(handleLifeFinance("lf-create-transaction", null, harness.context), true);
    assert.match(harness.dialogs[0].body, new RegExp(`name="date"[^>]*value="${expected}"`));
  }
});

test("transaction confirmation reviews escaped title, type, amount, date, and category before preserving existing records", () => withDom((document) => {
  const existing = { id: "transaction-01", title: "ค่าเดินทางเดิม", type: "expense", amount: 85, date: "2026-09-02", category: "เดินทาง" };
  const state = initialState({ transactions: [structuredClone(existing)] });
  const harness = createContext(state);
  handleLifeFinance("lf-create-transaction", null, harness.context);
  const submitted = formDataFrom(document, [
    { name: "title", value: "หนังสือ <ใหม่>" },
    { name: "type", value: "expense" },
    { name: "amount", value: "125.5" },
    { name: "date", value: "2026-09-10" },
    { name: "category", value: "เรียน & อ่าน" },
  ]);

  assert.equal(harness.dialogs[0].onSubmit(submitted), true);
  assert.equal(harness.confirmations.length, 1);
  const body = harness.confirmations[0].body;
  assert.match(body, /หนังสือ &lt;ใหม่&gt;/);
  assert.match(body, /รายจ่าย/);
  assert.match(body, /฿125\.50/);
  assert.match(body, /2026-09-10\|short/);
  assert.match(body, /เรียน &amp; อ่าน/);
  assert.equal(state.transactions.length, 1);

  harness.confirmations[0].onConfirm();
  assert.deepEqual(state.transactions[0], existing);
  assert.deepEqual(state.transactions[1], {
    id: "transaction-02",
    title: "หนังสือ <ใหม่>",
    type: "expense",
    amount: 125.5,
    date: "2026-09-10",
    category: "เรียน & อ่าน",
  });
}));

test("goal confirmation includes its due date and editing preserves its ID and unrelated fields", () => withDom((document) => {
  const existing = { id: "goal-07", title: "กองทุนเดิม", domain: "finance", current: 10, target: 20, unit: "บาท", dueDate: "2026-11-30", periodType: "year", customField: "keep" };
  const state = initialState({ goals: [structuredClone(existing)] });
  const harness = createContext(state);
  handleLifeFinance("lf-edit-goal", { dataset: { id: existing.id } }, harness.context);
  const submitted = formDataFrom(document, [
    { name: "title", value: "กองทุน <เกษียณ>" },
    { name: "domain", value: "finance" },
    { name: "periodType", value: "year" },
    { name: "unit", value: "บาท" },
    { name: "current", value: "15000" },
    { name: "target", value: "30000" },
    { name: "dueDate", value: "2026-12-15" },
  ]);

  assert.equal(harness.dialogs[0].onSubmit(submitted), true);
  assert.match(harness.confirmations[0].body, /กองทุน &lt;เกษียณ&gt;/);
  assert.match(harness.confirmations[0].body, /2026-12-15\|short/);
  assert.match(harness.confirmations[0].body, /การเงิน/);
  assert.match(harness.confirmations[0].body, /รายปี/);
  assert.equal(state.goals[0].title, existing.title);

  harness.confirmations[0].onConfirm();
  assert.equal(state.goals.length, 1);
  assert.equal(state.goals[0].id, existing.id);
  assert.equal(state.goals[0].customField, "keep");
  assert.equal(state.goals[0].dueDate, "2026-12-15");
}));

test("profile confirmation shows the chosen mode in Thai and preserves other profile fields", () => withDom((document) => {
  const state = initialState({ profile: { name: "คุณเมย์", mode: "professional", theme: "light" } });
  const harness = createContext(state);
  const { button } = mountForm(document, [
    { name: "name", value: "เมย์ & <เพื่อน>" },
    { name: "mode", value: "personal" },
  ], "lf-profile-form");

  handleLifeFinance("lf-save-profile", button, harness.context);
  assert.match(harness.confirmations[0].body, /เมย์ &amp; &lt;เพื่อน&gt;/);
  assert.match(harness.confirmations[0].body, /เน้นชีวิตส่วนตัว/);
  assert.doesNotMatch(harness.confirmations[0].body, /personal/);
  assert.equal(state.profile.mode, "professional");

  harness.confirmations[0].onConfirm();
  assert.deepEqual(state.profile, { name: "เมย์ & <เพื่อน>", mode: "personal", theme: "light" });
}));

test("settings exposes seller mode, keeps professional as the default, and confirms seller mode in Thai", () => withDom((document) => {
  const professionalState = initialState();
  const professionalMarkup = renderLifeFinance("settings", createContext(professionalState).context);
  assert.match(professionalMarkup, /<option value="professional" selected>เน้นงานอาชีพ<\/option>/);

  const state = initialState({ profile: { name: "คุณเมย์", mode: "seller" } });
  const harness = createContext(state);
  const sellerMarkup = renderLifeFinance("settings", harness.context);
  assert.match(sellerMarkup, /<option value="seller" selected>ผู้ขาย<\/option>/);
  const { button } = mountForm(document, [
    { name: "name", value: "คุณเมย์" },
    { name: "mode", value: "seller" },
  ], "lf-profile-form");

  handleLifeFinance("lf-save-profile", button, harness.context);
  assert.match(harness.confirmations[0].body, /ผู้ขาย/);
  assert.doesNotMatch(harness.confirmations[0].body, /seller/);
  harness.confirmations[0].onConfirm();
  assert.equal(state.profile.mode, "seller");
}));

test("weekly review confirms the actual note text and preserves notes from other weeks", () => withDom((document) => {
  const state = initialState({ reviewNotesByWeek: { "2026-09-28": "โน้ตสัปดาห์ก่อน" } });
  const harness = createContext(state);
  const { button } = mountForm(document, [{ name: "reviewNote", tag: "textarea", value: "ทบทวน <เป้าหมาย>\nรายรับ & รายจ่าย" }], "lf-review-form");

  handleLifeFinance("lf-save-review", button, harness.context);
  assert.match(harness.confirmations[0].body, /2026-10-05\|short/);
  assert.match(harness.confirmations[0].body, /ทบทวน &lt;เป้าหมาย&gt;<br>รายรับ &amp; รายจ่าย/);
  assert.equal(state.reviewNotesByWeek["2026-10-05"], undefined);

  harness.confirmations[0].onConfirm();
  assert.equal(state.reviewNotesByWeek["2026-10-05"], "ทบทวน <เป้าหมาย>\nรายรับ & รายจ่าย");
  assert.equal(state.reviewNotesByWeek["2026-09-28"], "โน้ตสัปดาห์ก่อน");
}));

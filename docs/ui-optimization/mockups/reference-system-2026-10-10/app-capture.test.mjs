import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { sampleState, STORAGE_KEY } from "./data.mjs";

let appInstance = 0;

async function withApp(run) {
  const dom = new JSDOM(`<!doctype html><html lang="th"><body>
    <div id="app"></div>
    <dialog id="app-dialog" aria-labelledby="dialog-title"></dialog>
    <div id="toast-region" role="status" aria-live="polite"></div>
  </body></html>`, { url: "http://localhost:4173/#/today", pretendToBeVisual: true });
  const { window } = dom;
  const dialog = window.document.querySelector("#app-dialog");
  window.matchMedia = () => ({ matches: false });
  Object.defineProperty(dialog, "open", { configurable: true, get() { return this.hasAttribute("open"); } });
  dialog.showModal = function showModal() { this.setAttribute("open", ""); };
  dialog.close = function close() {
    this.removeAttribute("open");
    this.dispatchEvent(new window.Event("close"));
  };

  const replacements = new Map();
  for (const [name, value] of Object.entries({
    window,
    document: window.document,
    location: window.location,
    localStorage: window.localStorage,
    FormData: window.FormData,
  })) {
    replacements.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  }

  try {
    await import(`./app.mjs?capture-test=${appInstance += 1}`);
    await run({ window, document: window.document, storage: window.localStorage });
  } finally {
    window.close();
    for (const [name, descriptor] of replacements) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    }
  }
}

function click(window, element) {
  element.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
}

function submit(window, document) {
  const form = document.querySelector("#dialog-form");
  assert.ok(form, "capture dialog form is open");
  form.dispatchEvent(new window.Event("submit", { bubbles: true, cancelable: true }));
}

function setField(document, name, value) {
  const field = document.querySelector(`#dialog-form [name="${name}"]`);
  assert.ok(field, `expected capture field ${name}`);
  field.value = value;
}

function changeType(window, document, type) {
  const selector = document.querySelector('#dialog-form [data-change="capture-type"]');
  assert.ok(selector, "capture type selector is available");
  selector.value = type;
  selector.dispatchEvent(new window.Event("change", { bubbles: true }));
}

function proposalValue(document, label) {
  const row = [...document.querySelectorAll(".proposal-list > div")]
    .find((item) => item.querySelector("dt")?.textContent === label);
  return row?.querySelector("dd")?.textContent;
}

test("task review and edit round-trip preserves and summarizes the health domain", async () => {
  await withApp(({ window, document, storage }) => {
    click(window, document.querySelector(".topbar-add"));
    setField(document, "title", "เดินเล่นหลังอาหาร");
    setField(document, "domain", "health");
    submit(window, document);

    assert.equal(document.querySelector("#dialog-title").textContent, "ตรวจสอบก่อนบันทึก");
    assert.equal(proposalValue(document, "ด้านที่เกี่ยวข้อง"), "สุขภาพ");
    click(window, document.querySelector('[data-action="capture-back"]'));
    assert.equal(document.querySelector('#dialog-form [name="domain"]').value, "health");

    submit(window, document);
    assert.equal(proposalValue(document, "ด้านที่เกี่ยวข้อง"), "สุขภาพ");
    submit(window, document);
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    const task = saved.state.tasks.find((item) => item.title === "เดินเล่นหลังอาหาร");
    assert.equal(task.domain, "health");
  });
});

test("switching capture types and returning preserves transaction fields and review details", async () => {
  await withApp(({ window, document, storage }) => {
    click(window, document.querySelector(".topbar-add"));
    setField(document, "title", "รับค่าจ้างออกแบบ");
    setField(document, "domain", "health");
    changeType(window, document, "transaction");
    setField(document, "amount", "125.50");
    setField(document, "category", "งานออกแบบ");
    setField(document, "transactionType", "income");

    changeType(window, document, "task");
    assert.equal(document.querySelector('#dialog-form [name="domain"]').value, "health");
    changeType(window, document, "transaction");
    assert.equal(document.querySelector('#dialog-form [name="transactionType"]').value, "income");
    assert.equal(document.querySelector('#dialog-form [name="amount"]').value, "125.50");
    assert.equal(document.querySelector('#dialog-form [name="category"]').value, "งานออกแบบ");

    submit(window, document);
    assert.equal(proposalValue(document, "ชนิดรายการ"), "รายรับ");
    assert.equal(proposalValue(document, "หมวดหมู่"), "งานออกแบบ");
    click(window, document.querySelector('[data-action="capture-back"]'));
    assert.equal(document.querySelector('#dialog-form [name="transactionType"]').value, "income");
    assert.equal(document.querySelector('#dialog-form [name="category"]').value, "งานออกแบบ");
    submit(window, document);
    assert.equal(proposalValue(document, "ชนิดรายการ"), "รายรับ");
    assert.equal(proposalValue(document, "หมวดหมู่"), "งานออกแบบ");
    submit(window, document);

    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    const transaction = saved.state.transactions.find((item) => item.title === "รับค่าจ้างออกแบบ");
    assert.equal(transaction.type, "income");
    assert.equal(transaction.amount, 125.5);
    assert.equal(transaction.category, "งานออกแบบ");
  });
});

test("a task cannot keep a time when its planned date is blank", async () => {
  await withApp(({ window, document, storage }) => {
    click(window, document.querySelector(".topbar-add"));
    setField(document, "title", "นัดหมายที่ไม่มีวันที่");
    setField(document, "date", "");
    setField(document, "time", "10:30");
    submit(window, document);

    assert.equal(document.querySelector("#dialog-title").textContent, "เพิ่มงาน");
    assert.equal(document.querySelector("#toast-region").textContent, "หากระบุเวลา โปรดระบุวันวางแผนด้วย");
    assert.equal(storage.length, 0);
  });
});

test("only task and event capture expose and review a time", async () => {
  await withApp(({ window, document, storage }) => {
    click(window, document.querySelector(".topbar-add"));
    changeType(window, document, "event");
    setField(document, "title", "นัดหมายทีม");
    setField(document, "time", "17:30");
    submit(window, document);

    assert.equal(proposalValue(document, "เวลา"), "17:30");
    submit(window, document);
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    assert.equal(saved.state.events.find((item) => item.title === "นัดหมายทีม").time, "17:30");
  });

  for (const type of ["bill", "note", "transaction"]) {
    await withApp(({ window, document, storage }) => {
      click(window, document.querySelector(".topbar-add"));
      setField(document, "time", "17:30");
      changeType(window, document, type);
      setField(document, "title", `รายการ ${type}`);
      if (type === "bill" || type === "transaction") setField(document, "amount", "12.50");

      assert.equal(document.querySelector('#dialog-form [name="time"]'), null, `${type} does not show an unsupported time field`);
      submit(window, document);
      assert.equal(proposalValue(document, "เวลา"), undefined, `${type} review does not promise an unsaved time`);
      submit(window, document);

      const saved = JSON.parse(storage.getItem(STORAGE_KEY));
      const collection = type === "bill" ? "bills" : type === "note" ? "notes" : "transactions";
      const record = saved.state[collection].find((item) => item.title === `รายการ ${type}`);
      assert.ok(record, `${type} record is saved`);
      assert.equal(Object.hasOwn(record, "time"), false, `${type} record schema has no time field`);
    });
  }
});

test("a valid v2 storage event refreshes the active tab and malformed state is ignored", async () => {
  await withApp(({ window, document, storage }) => {
    window.history.replaceState(null, "", "#/tasks");
    const incomingState = structuredClone(sampleState);
    incomingState.tasks.push({
      id: "task-from-another-tab",
      title: "งานที่เพิ่มจากอีกแท็บ",
      date: incomingState.date,
      dueDate: "",
      time: "",
      duration: null,
      domain: "work",
      status: "open",
      priority: false,
      projectId: null,
      goalId: null,
    });

    window.dispatchEvent(new window.StorageEvent("storage", {
      key: STORAGE_KEY,
      newValue: JSON.stringify({ version: 2, state: incomingState }),
      storageArea: storage,
      url: "http://localhost:4173/other-tab",
    }));
    assert.ok(document.body.textContent.includes("งานที่เพิ่มจากอีกแท็บ"));

    const incompleteState = { ...incomingState, transactions: undefined };
    window.dispatchEvent(new window.StorageEvent("storage", {
      key: STORAGE_KEY,
      newValue: JSON.stringify({ version: 2, state: incompleteState }),
      storageArea: storage,
      url: "http://localhost:4173/other-tab",
    }));
    assert.ok(document.body.textContent.includes("งานที่เพิ่มจากอีกแท็บ"));
    assert.equal(storage.length, 0);
  });
});

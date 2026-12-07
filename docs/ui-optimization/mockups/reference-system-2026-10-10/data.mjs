export const STORAGE_KEY = "kemtit-reference-system-2026-10-10-v2";
const LEGACY_STORAGE_KEY = "kemtit-reference-system-2026-10-10-v1";
export const SAMPLE_DATE = "2026-10-10";

export const sampleState = {
  date: SAMPLE_DATE,
  calendarView: "day",
  planView: "week",
  taskFilter: "open",
  scope: "all",
  goalId: null,
  projectId: null,
  tasks: [
    {
      id: "task-proposal",
      title: "วางโครงร่างข้อเสนอไตรมาส 4",
      date: SAMPLE_DATE,
      dueDate: SAMPLE_DATE,
      time: "09:30",
      duration: 60,
      domain: "work",
      status: "open",
      priority: true,
      projectId: "project-siri",
      goalId: "goal-work",
    },
    {
      id: "task-launch-art",
      title: "สรุปภาพสำหรับหน้าเปิดตัว",
      date: SAMPLE_DATE,
      dueDate: SAMPLE_DATE,
      time: "11:00",
      duration: 45,
      domain: "work",
      status: "open",
      priority: true,
      projectId: "project-siri",
      goalId: "goal-work",
    },
    {
      id: "task-walk",
      title: "เดินเร็วรอบสวน",
      date: SAMPLE_DATE,
      dueDate: SAMPLE_DATE,
      time: "16:30",
      duration: 30,
      domain: "health",
      status: "open",
      priority: true,
      projectId: null,
      goalId: "goal-health",
    },
    {
      id: "task-week-review",
      title: "ทบทวนค่าใช้จ่ายประจำสัปดาห์",
      date: "",
      dueDate: "2026-10-11",
      time: "",
      duration: 30,
      domain: "finance",
      status: "open",
      priority: false,
      projectId: null,
      goalId: "goal-savings",
    },
    {
      id: "task-send-quote",
      title: "ส่งใบเสนอราคาให้คุณแพรว",
      date: "2026-10-09",
      dueDate: "2026-10-09",
      time: "14:00",
      duration: 25,
      domain: "work",
      status: "open",
      priority: false,
      projectId: "project-siri",
      goalId: "goal-work",
    },
    {
      id: "task-weekly-plan",
      title: "จัดโต๊ะทำงานและวางแผนสัปดาห์",
      date: SAMPLE_DATE,
      dueDate: SAMPLE_DATE,
      time: "08:45",
      duration: 20,
      domain: "growth",
      status: "done",
      priority: false,
      projectId: null,
      goalId: null,
    },
  ],
  events: [
    { id: "event-coffee", title: "กาแฟกับพี่นิด", date: SAMPLE_DATE, time: "08:00", duration: 45 },
    { id: "event-review", title: "คุยแบบหน้าเปิดตัว", date: SAMPLE_DATE, time: "13:30", duration: 45 },
    { id: "event-family", title: "มื้อเย็นกับครอบครัว", date: "2026-10-11", time: "18:00", duration: 90 },
  ],
  blocks: [
    { id: "block-proposal", title: "วางโครงร่างข้อเสนอไตรมาส 4", date: SAMPLE_DATE, time: "09:30", duration: 60, taskId: "task-proposal" },
    { id: "block-art", title: "สรุปภาพสำหรับหน้าเปิดตัว", date: SAMPLE_DATE, time: "11:00", duration: 45, taskId: "task-launch-art" },
    { id: "block-walk", title: "เดินเร็วรอบสวน", date: SAMPLE_DATE, time: "16:30", duration: 30, taskId: "task-walk" },
  ],
  goals: [
    { id: "goal-work", title: "เพิ่มรายได้จากงานออกแบบ", domain: "work", periodType: "month", current: 15300, target: 25000, unit: "บาท", dueDate: "2026-10-31" },
    { id: "goal-health", title: "ขยับร่างกายสัปดาห์ละ 4 วัน", domain: "health", periodType: "week", current: 2, target: 4, unit: "วัน", dueDate: "2026-10-11" },
    { id: "goal-savings", title: "เก็บเงินสำรอง 12,000 บาท", domain: "finance", periodType: "year", current: 7200, target: 12000, unit: "บาท", dueDate: "2026-12-31" },
  ],
  habits: [
    { id: "habit-reading", title: "อ่านหนังสือ 15 นาที", checks: ["2026-10-07", "2026-10-08", "2026-10-09"] },
    { id: "habit-water", title: "ดื่มน้ำให้ครบ 6 แก้ว", checks: ["2026-10-08", "2026-10-09"] },
    { id: "habit-stretch", title: "ยืดเหยียดช่วงเช้า", checks: ["2026-10-06", "2026-10-07", "2026-10-08", "2026-10-09"] },
  ],
  bills: [
    { id: "bill-phone", title: "ค่าโทรศัพท์", amount: 599, dueDate: "2026-10-12", paid: false },
    { id: "bill-home", title: "ค่าส่วนกลางที่พัก", amount: 1850, dueDate: "2026-10-15", paid: false },
  ],
  transactions: [
    { id: "tx-income", title: "รับชำระงานออกแบบ", type: "income", amount: 12500, date: "2026-10-08", category: "รายได้" },
    { id: "tx-grocery", title: "ซื้อของเข้าบ้าน", type: "expense", amount: 1260, date: "2026-10-09", category: "ของใช้" },
    { id: "tx-coffee", title: "กาแฟและอาหารเช้า", type: "expense", amount: 185, date: SAMPLE_DATE, category: "อาหาร" },
    { id: "tx-transit", title: "ค่าเดินทาง", type: "expense", amount: 240, date: "2026-10-07", category: "เดินทาง" },
    { id: "tx-course", title: "คอร์สวาดภาพดิจิทัล", type: "expense", amount: 890, date: "2026-10-05", category: "การเรียนรู้" },
  ],
  entries: [
    { id: "entry-cover", title: "ออกแบบภาพหน้าปกชุดศิริ", goalId: "goal-work", value: 13200, date: "2026-10-08" },
    { id: "entry-layout", title: "จัดหน้าสื่อเปิดตัว", goalId: "goal-work", value: 2100, date: "2026-10-09" },
  ],
  notes: [
    { id: "note-week", title: "บันทึกประจำวัน", body: "ทำงานชิ้นสำคัญก่อน แล้วค่อยตอบข้อความช่วงบ่าย", date: SAMPLE_DATE },
  ],
  projects: [
    { id: "project-siri", title: "หน้าเปิดตัวแบรนด์ศิริ", description: "วางภาพและข้อความสำหรับหน้าเปิดตัว", goalId: "goal-work" },
    { id: "project-shop", title: "ปรับหน้าร้านออนไลน์", description: "จัดหมวดสินค้าและทบทวนภาพหน้าร้าน", goalId: null },
  ],
  budget: 18000,
  reviewNote: "",
  profile: { name: "คุณเมย์", mode: "professional" },
};

function copy(value) {
  return structuredClone(value);
}

function hasExpectedShape(value) {
  return value && typeof value === "object" && value.date &&
    ["tasks", "events", "blocks", "goals", "habits", "bills", "transactions", "entries", "notes", "projects"]
      .every((key) => Array.isArray(value[key]));
}

export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved?.version === 2 && hasExpectedShape(saved.state)) return saved.state;

    const previous = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) || "null");
    if (previous?.version === 1 && hasExpectedShape(previous.state)) {
      const migratedState = { ...previous.state, calendarView: "day" };
      saveState(migratedState);
      return migratedState;
    }
  } catch {
    // A blocked or unavailable local store leaves the editable sample in memory.
  }
  return copy(sampleState);
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, state }));
  } catch {
    // The demo remains usable in memory when browser storage is unavailable.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Nothing else is needed when browser storage is unavailable.
  }
  return copy(sampleState);
}

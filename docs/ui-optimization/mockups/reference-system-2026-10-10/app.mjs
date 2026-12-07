import { loadState, resetState, saveState, STORAGE_KEY } from "./data.mjs";
import { renderDashboardCalendar, handleDashboardCalendar } from "./dashboard-calendar.mjs";
import { renderOperations, handleOperations } from "./operations.mjs";
import { renderLifeFinance, handleLifeFinance } from "./life-finance.mjs";

const ROUTES = [
  { id: "today", label: "วันนี้", icon: "sun", group: "เริ่มต้น" },
  { id: "plan", label: "วางแผน", icon: "plan", group: "วางแผน" },
  { id: "calendar", label: "ปฏิทิน", icon: "calendar", group: "วางแผน" },
  { id: "tasks", label: "งานทั้งหมด", icon: "check", group: "วางแผน" },
  { id: "inbox", label: "กล่องรับเข้า", icon: "inbox", group: "วางแผน" },
  { id: "projects", label: "โครงการ", icon: "layers", group: "งานและเป้าหมาย" },
  { id: "sales", label: "รายการขาย", icon: "briefcase", group: "งานและเป้าหมาย" },
  { id: "goals", label: "เป้าหมาย", icon: "target", group: "งานและเป้าหมาย" },
  { id: "life", label: "ชีวิตประจำวัน", icon: "leaf", group: "ชีวิตประจำวัน" },
  { id: "finance", label: "การเงิน", icon: "wallet", group: "ชีวิตประจำวัน" },
  { id: "reviews", label: "ทบทวนสัปดาห์", icon: "review", group: "ภาพรวม" },
  { id: "insights", label: "ภาพรวม", icon: "chart", group: "ภาพรวม" },
  { id: "more", label: "เพิ่มเติม", icon: "more", group: "อื่น ๆ" },
  { id: "settings", label: "ตั้งค่า", icon: "settings", group: "อื่น ๆ" },
];
const DEEP_ROUTES = ["goal-detail", "project-detail"];
const STATE_ARRAY_FIELDS = ["tasks", "events", "blocks", "goals", "habits", "bills", "transactions", "entries", "notes", "projects"];

const ICON_PATHS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  plan: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4m8-4v4M3 10h18m-13 4h3m-3 3h7"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18m-13 4h2m-2 3h2m4-3h2"/>',
  check: '<path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="9"/>',
  inbox: '<path d="M4 4h16l1 11h-5l-2 3h-4l-2-3H3L4 4Z"/><path d="M8 9h8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5m-18 5 9 5 9-5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-12 0v2h6v-2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  leaf: '<path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 8-8 8-16Z"/><path d="M4 21c2-5 6-8 12-11"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18m-5 5h5"/><circle cx="16" cy="14" r=".5"/>',
  review: '<path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"/><path d="M16 7h3v3"/>',
  chart: '<path d="M3 3v18h18M8 16v-5m5 5V7m5 9v-8"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.5-2.6L6.9 15a8 8 0 0 1 0-2l-1.4-1.1L7 9.3l1.7.6a8 8 0 0 1 1.8-1l.3-1.8h3l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.5 2.6-1.4 1.1a8 8 0 0 1-.1 2Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  sparkle: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  note: '<path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8 12h8m-8 4h8"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
};

const state = loadState();
const app = document.querySelector("#app");
const dialog = document.querySelector("#app-dialog");
const toastRegion = document.querySelector("#toast-region");
let dialogSubmitHandler = null;
let toastTimer = null;
let captureDraft = null;
let captureFormDrafts = {};
let activeCaptureType = null;
let priorFocus = null;
let restoreFocusOnClose = true;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function icon(name, size = 20) {
  const paths = ICON_PATHS[name] || ICON_PATHS.sparkle;
  return `<svg class="icon" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function dateLabel(isoDate, format = "long") {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  const options = {
    long: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
    short: { weekday: "short", day: "numeric", month: "short" },
    month: { month: "long", year: "numeric" },
    year: { year: "numeric" },
  }[format] || { day: "numeric", month: "short", year: "numeric" };
  return new Intl.DateTimeFormat("th-TH-u-ca-buddhist", options).format(date);
}

function money(amount) {
  return new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(Number(amount) || 0);
}

function offsetDate(isoDate, days) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + Number(days));
  return date.toISOString().slice(0, 10);
}

function header(title, description = "", actionsHtml = "") {
  return `<header class="page-head"><div class="page-head-copy"><h1>${esc(title)}</h1>${description ? `<p class="page-description">${esc(description)}</p>` : ""}</div>${actionsHtml ? `<div class="page-head-actions">${actionsHtml}</div>` : ""}</header>`;
}

function update(mutator) {
  mutator(state);
  saveState(state);
  renderApp();
}

function navigate(route) {
  const safeRoute = ROUTES.some((item) => item.id === route) || DEEP_ROUTES.includes(route) ? route : "today";
  const hash = `#/${safeRoute}`;
  if (location.hash === hash) renderApp();
  else location.hash = hash;
}

function notify(message) {
  toastRegion.textContent = message;
  toastRegion.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastRegion.classList.remove("visible"), 2800);
}

function closeDialog(restoreFocus = true) {
  restoreFocusOnClose = restoreFocus;
  if (dialog.open) dialog.close();
  dialogSubmitHandler = null;
}

function openDialog({ title, body, submitLabel = "บันทึก", onSubmit, showSubmit = true, secondaryLabel = "ยกเลิก" }) {
  const alreadyOpen = dialog.open;
  if (!alreadyOpen) priorFocus = document.activeElement;
  dialogSubmitHandler = onSubmit || null;
  dialog.innerHTML = `
    <form class="dialog-form" id="dialog-form" novalidate>
      <div class="dialog-head"><div><p class="eyebrow">พื้นที่ตัวอย่าง</p><h2 id="dialog-title">${esc(title)}</h2></div><button class="icon-button" type="button" data-action="dialog-close" aria-label="ปิดหน้าต่าง">${icon("close", 18)}</button></div>
      <div class="dialog-body">${body}</div>
      <div class="dialog-actions"><button class="button ghost" type="button" data-action="dialog-close">${esc(secondaryLabel)}</button>${showSubmit ? `<button class="button primary" type="submit">${esc(submitLabel)}</button>` : ""}</div>
    </form>`;
  if (!alreadyOpen) dialog.showModal();
  window.requestAnimationFrame(() => {
    dialog.querySelector("input:not([type=hidden]), textarea, select, button[type=submit]")?.focus();
  });
}

function confirm({ title, body, onConfirm, confirmLabel = "ยืนยัน" }) {
  openDialog({
    title,
    body,
    submitLabel: confirmLabel,
    onSubmit: () => {
      onConfirm?.();
      return true;
    },
  });
}

function newId(prefix) {
  const randomPart = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return `${prefix}-${randomPart}`;
}

const ctx = {
  state,
  esc,
  icon,
  dateLabel,
  money,
  offsetDate,
  header,
  update,
  navigate,
  notify,
  openDialog,
  capture: openCapture,
  confirm,
};

function routeFromHash() {
  const requested = location.hash.replace(/^#\/?/, "").split(/[?&]/)[0];
  return ROUTES.some((item) => item.id === requested) || DEEP_ROUTES.includes(requested) ? requested : "today";
}

function sidebarMarkup(route) {
  const groups = ["เริ่มต้น", "วางแผน", "งานและเป้าหมาย", "ชีวิตประจำวัน", "ภาพรวม", "อื่น ๆ"];
  const visibleRoutes = ROUTES.filter((item) => {
    if (item.id === "sales") return state.profile?.mode === "seller";
    if (item.id === "projects") return state.profile?.mode !== "seller";
    return true;
  });
  return `<aside class="sidebar" id="sidebar" aria-label="เมนูหลัก">
    <div class="brand-row"><span class="brand-mark" aria-hidden="true">ก</span><span class="brand-name">Kemtit</span><span class="brand-caption">พื้นที่วางแผน</span></div>
    <nav class="primary-nav">${groups.map((group) => {
      const items = visibleRoutes.filter((item) => item.group === group);
      if (!items.length) return "";
      return `<div class="nav-group"><p class="nav-label">${group}</p>${items.map((item) => {
        const active = route === item.id || (route === "goal-detail" && item.id === "goals") || (route === "project-detail" && item.id === "projects");
        const label = item.id === "tasks" ? "งาน" : item.label;
        return `<button class="nav-item ${active ? "active" : ""}" data-action="navigate" data-route="${item.id}" ${active ? 'aria-current="page"' : ""}>${icon(item.icon, 18)}<span>${label}</span></button>`;
      }).join("")}</div>`;
    }).join("")}</nav>
    <div class="sidebar-footer"><div class="sidebar-profile"><span class="avatar">${esc((state.profile.name || "ค").slice(0, 1))}</span><span><strong>${esc(state.profile.name || "ผู้ใช้")}</strong><small>พื้นที่ตัวอย่างส่วนตัว</small></span>${icon("more", 16)}</div><button class="sidebar-reset" data-action="reset-sample">คืนค่าข้อมูลตัวอย่าง</button></div>
  </aside>`;
}

function topbarMarkup() {
  return `<header class="topbar">
    <button class="icon-button menu-trigger" data-action="drawer-toggle" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="sidebar">${icon("menu", 20)}</button>
    <div class="topbar-brand"><span class="brand-mark">ก</span><span>Kemtit</span></div>
    <div class="topbar-spacer"></div>
    <button class="button ghost topbar-add" data-action="capture" data-type="task" aria-label="เพิ่มรายการ">${icon("plus", 17)}<span>เพิ่มรายการ</span></button>
    <button class="icon-button notification-button" data-action="notifications" aria-label="ดูงานและบิลที่ใกล้ครบกำหนด">${icon("bell", 18)}</button>
    <button class="profile-chip" data-action="navigate" data-route="settings" aria-label="ตั้งค่าโปรไฟล์"><span class="avatar">${esc((state.profile.name || "ค").slice(0, 1))}</span><span class="profile-name">${esc(state.profile.name || "ผู้ใช้")}</span></button>
  </header>`;
}

function mobileNavMarkup(route) {
  const todayActive = route === "today";
  const planActive = ["plan", "calendar", "tasks", "inbox", "projects", "project-detail", "sales", "goals", "goal-detail", "life", "finance", "reviews"].includes(route);
  const insightActive = route === "insights";
  const moreActive = ["more", "settings"].includes(route);
  return `<nav class="mobile-nav" aria-label="เมนูหลัก">
    <button class="mobile-nav-item ${todayActive ? "active" : ""}" data-action="navigate" data-route="today" ${todayActive ? 'aria-current="page"' : ""}>${icon("sun", 19)}<span>วันนี้</span></button>
    <button class="mobile-nav-item ${planActive ? "active" : ""}" data-action="navigate" data-route="plan" ${planActive ? 'aria-current="page"' : ""}>${icon("plan", 19)}<span>วางแผน</span></button>
    <button class="mobile-capture" data-action="capture" data-type="task" aria-label="เพิ่มรายการ">${icon("plus", 22)}</button>
    <button class="mobile-nav-item ${insightActive ? "active" : ""}" data-action="navigate" data-route="insights" ${insightActive ? 'aria-current="page"' : ""}>${icon("chart", 19)}<span>ภาพรวม</span></button>
    <button class="mobile-nav-item ${moreActive ? "active" : ""}" data-action="navigate" data-route="more" ${moreActive ? 'aria-current="page"' : ""}>${icon("more", 19)}<span>เพิ่มเติม</span></button>
  </nav>`;
}

function sampleNoticeMarkup() {
  return `<div class="sample-notice" role="note"><span class="sample-dot" aria-hidden="true"></span><p><strong>ข้อมูลตัวอย่าง · แบบออกแบบใหม่</strong><span>การเปลี่ยนแปลงบันทึกไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น</span></p><button data-action="reset-sample">คืนค่าตัวอย่าง</button></div>`;
}

function renderApp() {
  const previousTimeline = app.querySelector("[data-day-timeline]");
  const previousTimelineDate = previousTimeline?.dataset.date || "";
  const previousTimelineScroll = previousTimeline?.scrollTop || 0;
  const route = routeFromHash();
  const routeMarkup = renderDashboardCalendar(route, ctx) ?? renderOperations(route, ctx) ?? renderLifeFinance(route, ctx);
  app.innerHTML = `<div class="app-frame">
      ${sidebarMarkup(route)}
      <button class="drawer-scrim" data-action="close-drawer" aria-label="ปิดเมนู"></button>
      <div class="workspace">
        ${topbarMarkup()}
        <main class="page-content" id="main-content" tabindex="-1">${sampleNoticeMarkup()}<div class="screen-content">${routeMarkup || `<section class="empty-route card"><h1>ยังไม่มีหน้าจอนี้</h1><p>เลือกหน้าอื่นจากเมนูเพื่อดูข้อมูลตัวอย่าง</p><button class="button primary" data-action="navigate" data-route="today">กลับไปหน้าวันนี้</button></section>`}</div></main>
        ${mobileNavMarkup(route)}
      </div>
    </div>`;
  const dayTimeline = app.querySelector("[data-day-timeline]");
  if (dayTimeline) {
    if (previousTimelineDate === dayTimeline.dataset.date && previousTimelineScroll > 0) {
      dayTimeline.scrollTop = previousTimelineScroll;
    } else {
      dayTimeline.scrollTop = dayTimeline.querySelector("[data-scroll-anchor]")?.offsetTop || 0;
    }
  }
  const menuButton = app.querySelector(".menu-trigger");
  const mobile = window.matchMedia("(max-width: 900px)").matches;
  if (!mobile && app.classList.contains("drawer-open")) app.classList.remove("drawer-open");
  if (menuButton) menuButton.setAttribute("aria-expanded", app.classList.contains("drawer-open") ? "true" : "false");
}

function closeDrawer() {
  app.classList.remove("drawer-open");
  app.querySelector(".menu-trigger")?.setAttribute("aria-expanded", "false");
}

function toggleTask(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;
  update((current) => {
    const target = current.tasks.find((item) => item.id === id);
    target.status = target.status === "done" ? "open" : "done";
  });
  notify(task.status === "done" ? "ทำเครื่องหมายว่างานเสร็จแล้ว" : "นำงานกลับมาไว้ในรายการ");
}

function toggleHabit(id) {
  const habit = state.habits.find((item) => item.id === id);
  if (!habit) return;
  update((current) => {
    const target = current.habits.find((item) => item.id === id);
    const index = target.checks.indexOf(current.date);
    if (index >= 0) target.checks.splice(index, 1);
    else target.checks.push(current.date);
  });
  notify(habit.checks.includes(state.date) ? "บันทึกกิจวัตรแล้ว" : "นำบันทึกกิจวัตรออกแล้ว");
}

function toggleBill(id) {
  const bill = state.bills.find((item) => item.id === id);
  if (!bill) return;
  const wasPaid = bill.paid;
  confirm({
    title: wasPaid ? "ยกเลิกการชำระบิล" : "ทำเครื่องหมายว่าชำระแล้ว",
    body: `<p>ต้องการ${wasPaid ? "นำสถานะชำระแล้วออกจาก" : "ทำเครื่องหมายว่าชำระ"} <strong>${esc(bill.title)}</strong> ใช่ไหม</p><p class="dialog-note">การเปลี่ยนแปลงนี้จะไม่เพิ่มรายการรายรับหรือรายจ่ายโดยอัตโนมัติ</p>`,
    confirmLabel: wasPaid ? "ยกเลิกสถานะ" : "ชำระแล้ว",
    onConfirm: () => {
      update((current) => {
        const target = current.bills.find((item) => item.id === id);
        target.paid = !wasPaid;
      });
      notify(wasPaid ? "อัปเดตสถานะบิลแล้ว" : "บันทึกว่าชำระบิลแล้ว");
    },
  });
}

function openNotifications() {
  const cutoff = offsetDate(state.date, 14);
  const overdueTasks = state.tasks.filter((task) => task.status === "open" && task.dueDate && task.dueDate < state.date);
  const dueBills = state.bills.filter((bill) => !bill.paid && bill.dueDate <= cutoff).sort((left, right) => left.dueDate.localeCompare(right.dueDate));
  const taskContent = overdueTasks.length
    ? `<ul class="notification-list">${overdueTasks.map((task) => `<li><span>${icon("check", 15)}</span><div><strong>${esc(task.title)}</strong><small>เกินกำหนด ${esc(dateLabel(task.dueDate, "short"))}</small></div></li>`).join("")}</ul><button class="button ghost small notification-link" data-action="navigate" data-route="tasks">ไปที่งาน</button>`
    : `<p class="muted empty">ไม่มีงานที่เกินกำหนดตามวันที่เลือก</p>`;
  const billContent = dueBills.length
    ? `<ul class="notification-list">${dueBills.map((bill) => `<li><span>${icon("wallet", 15)}</span><div><strong>${esc(bill.title)}</strong><small>ครบกำหนด ${esc(dateLabel(bill.dueDate, "short"))}</small></div><b>${esc(money(bill.amount))}</b></li>`).join("")}</ul><button class="button ghost small notification-link" data-action="navigate" data-route="finance">ไปที่การเงิน</button>`
    : `<p class="muted empty">ไม่มีบิลที่รอชำระใน 14 วันตามวันที่เลือก</p>`;
  openDialog({
    title: "รายการที่ต้องติดตาม",
    showSubmit: false,
    secondaryLabel: "ปิด",
    body: `<section class="notification-section"><div class="card-head"><h3>งานเกินกำหนด</h3><span class="pill">${overdueTasks.length}</span></div>${taskContent}</section><section class="notification-section"><div class="card-head"><h3>บิลที่ยังไม่ชำระ · 14 วัน</h3><span class="pill">${dueBills.length}</span></div>${billContent}</section><p class="dialog-note">สรุปจากข้อมูลตัวอย่างของวันที่ ${esc(dateLabel(state.date, "short"))}</p>`,
  });
}

function handleCoreAction(action, element) {
  switch (action) {
    case "navigate":
      closeDrawer();
      if (dialog.open) closeDialog();
      navigate(element.dataset.route);
      return true;
    case "capture":
      closeDrawer();
      openCapture(element.dataset.type || "task", {
        projectId: element.dataset.projectId || null,
        goalId: element.dataset.goalId || null,
      });
      return true;
    case "task-toggle":
      toggleTask(element.dataset.id);
      return true;
    case "habit-toggle":
      toggleHabit(element.dataset.id);
      return true;
    case "bill-toggle":
      toggleBill(element.dataset.id);
      return true;
    case "drawer-toggle":
      app.classList.toggle("drawer-open");
      app.querySelector(".menu-trigger")?.setAttribute("aria-expanded", app.classList.contains("drawer-open") ? "true" : "false");
      return true;
    case "close-drawer":
      closeDrawer();
      return true;
    case "notifications":
      openNotifications();
      return true;
    case "dialog-close":
      closeDialog();
      return true;
    case "reset-sample":
      confirm({
        title: "คืนค่าข้อมูลตัวอย่าง",
        body: `<p>ล้างการเปลี่ยนแปลงในเบราว์เซอร์นี้ แล้วกลับไปใช้ข้อมูลตัวอย่างชุดเดิมใช่ไหม</p><p class="dialog-note">ข้อมูลตัวอย่างนี้ไม่เชื่อมต่อกับบัญชีหรือบริการภายนอก</p>`,
        confirmLabel: "คืนค่าตัวอย่าง",
        onConfirm: () => {
          const fresh = resetState();
          Object.keys(state).forEach((key) => delete state[key]);
          Object.assign(state, fresh);
          saveState(state);
          renderApp();
          notify("คืนค่าข้อมูลตัวอย่างแล้ว");
        },
      });
      return true;
    case "capture-back":
      if (captureDraft) {
        activeCaptureType = captureDraft.type;
        openCaptureForm(captureDraft.type, captureDraft);
      }
      return true;
    default:
      return false;
  }
}

const CAPTURE_TYPES = {
  task: "งาน",
  event: "นัดหมาย",
  bill: "บิล",
  note: "บันทึก",
  transaction: "รายการการเงิน",
};

function openCapture(type = "task", prefill = {}) {
  const safeType = Object.hasOwn(CAPTURE_TYPES, type) ? type : "task";
  const project = state.projects.find((item) => item.id === prefill.projectId) || null;
  const preferredGoal = project?.goalId || prefill.goalId;
  const goal = state.goals.find((item) => item.id === preferredGoal) || null;
  captureDraft = {
    type: safeType,
    date: prefill.date ?? state.date,
    dueDate: prefill.dueDate || "",
    ...prefill,
    projectId: project?.id || null,
    goalId: goal?.id || null,
  };
  activeCaptureType = safeType;
  captureFormDrafts = { [safeType]: { ...captureDraft } };
  openCaptureForm(safeType, captureDraft);
}

const DOMAIN_LABELS = {
  work: "งาน",
  health: "สุขภาพ",
  finance: "การเงิน",
  growth: "การเติบโต",
  family: "ครอบครัว",
  relationships: "ความสัมพันธ์",
};

function openCaptureForm(type, draft = {}) {
  const label = CAPTURE_TYPES[type] || CAPTURE_TYPES.task;
  const supportsTime = ["task", "event"].includes(type);
  const associationFields = `${draft.projectId ? `<input name="projectId" type="hidden" value="${esc(draft.projectId)}" />` : ""}${draft.goalId ? `<input name="goalId" type="hidden" value="${esc(draft.goalId)}" />` : ""}${type !== "task" && draft.dueDate != null ? `<input name="dueDate" type="hidden" value="${esc(draft.dueDate)}" />` : ""}`;
  const typePicker = `<label class="field"><span>ประเภท</span><select name="type" data-change="capture-type">${Object.entries(CAPTURE_TYPES).map(([value, title]) => `<option value="${value}" ${value === type ? "selected" : ""}>${title}</option>`).join("")}</select></label>`;
  const amountField = ["bill", "transaction"].includes(type) ? `<label class="field"><span>${type === "bill" ? "ยอดชำระ" : "จำนวนเงิน"} · จำเป็น</span><input name="amount" type="number" inputmode="decimal" min="0.01" step="0.01" value="${esc(draft.amount || "")}" required placeholder="0.00" /></label>` : "";
  const detailsField = ["note", "transaction"].includes(type) ? `<label class="field"><span>${type === "note" ? "รายละเอียด" : "หมวดหมู่"}</span>${type === "note" ? `<textarea name="body" rows="3" maxlength="1000" placeholder="รายละเอียดเพิ่มเติม">${esc(draft.body || "")}</textarea>` : `<input name="category" maxlength="60" value="${esc(draft.category || "")}" placeholder="เช่น อาหาร" />`}</label>` : "";
  const transactionType = type === "transaction" ? `<label class="field"><span>ชนิดรายการ</span><select name="transactionType"><option value="expense" ${draft.transactionType === "expense" ? "selected" : ""}>รายจ่าย</option><option value="income" ${draft.transactionType === "income" ? "selected" : ""}>รายรับ</option></select></label>` : "";
  const domain = DOMAIN_LABELS[draft.domain] ? draft.domain : "work";
  const domainField = type === "task" ? `<label class="field"><span>ด้านที่เกี่ยวข้อง</span><select name="domain">${Object.entries(DOMAIN_LABELS).map(([value, title]) => `<option value="${value}" ${domain === value ? "selected" : ""}>${title}</option>`).join("")}</select></label>` : "";
  const dateFields = type === "task"
    ? `<div class="form-grid two-fields"><label class="field"><span>วันวางแผน · ไม่บังคับ</span><input name="date" type="date" value="${esc(draft.date ?? state.date)}" /></label><label class="field"><span>เส้นตาย · ไม่บังคับ</span><input name="dueDate" type="date" value="${esc(draft.dueDate || "")}" /></label></div><label class="field"><span>เวลา · ไม่บังคับ</span><input name="time" type="time" value="${esc(draft.time || "")}" /></label>`
    : supportsTime
      ? `<div class="form-grid two-fields"><label class="field"><span>วันที่</span><input name="date" type="date" value="${esc(draft.date ?? state.date)}" required /></label><label class="field"><span>เวลา · ไม่บังคับ</span><input name="time" type="time" value="${esc(draft.time || "")}" /></label></div>`
      : `<label class="field"><span>${type === "bill" ? "วันครบกำหนด" : "วันที่"}</span><input name="date" type="date" value="${esc(draft.date ?? state.date)}" required /></label>`;
  openDialog({
    title: `เพิ่ม${label}`,
    submitLabel: "ตรวจสอบรายการ",
    body: `<p class="dialog-note">เพิ่มข้อมูลลงในพื้นที่ตัวอย่างส่วนตัวของคุณ</p>${associationFields}${typePicker}<label class="field"><span>ชื่อรายการ</span><input name="title" maxlength="160" value="${esc(draft.title || "")}" required autocomplete="off" placeholder="พิมพ์ชื่อรายการ" /></label>${dateFields}${amountField}${domainField}${transactionType}${detailsField}`,
    onSubmit: (formData) => {
      const nextType = formData.get("type");
      const title = String(formData.get("title") || "").trim();
      const date = String(formData.get("date") || "");
      const dueDate = String(formData.get("dueDate") || "");
      const time = supportsTime ? String(formData.get("time") || "").trim() : "";
      const amountText = String(formData.get("amount") || "").trim();
      const amount = Number(amountText);
      const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date);
      const validDueDate = /^\d{4}-\d{2}-\d{2}$/.test(dueDate);
      const needsAmount = ["bill", "transaction"].includes(nextType);
      if (!title || (nextType !== "task" && !validDate) || (nextType === "task" && date && !validDate) || (nextType === "task" && dueDate && !validDueDate) || (needsAmount && (amountText === "" || !Number.isFinite(amount) || amount <= 0))) {
        notify("ตรวจสอบชื่อรายการ วันที่ และจำนวนเงินอีกครั้ง");
        return false;
      }
      if (nextType === "task" && !date && time) {
        notify("หากระบุเวลา โปรดระบุวันวางแผนด้วย");
        return false;
      }
      captureDraft = {
        type: nextType,
        title,
        date,
        dueDate,
        time,
        amount,
        domain: String(formData.get("domain") || "work"),
        body: String(formData.get("body") || "").trim(),
        category: String(formData.get("category") || "อื่น ๆ").trim() || "อื่น ๆ",
        transactionType: formData.get("transactionType") === "income" ? "income" : "expense",
        projectId: String(formData.get("projectId") || "") || null,
        goalId: String(formData.get("goalId") || "") || null,
      };
      activeCaptureType = nextType;
      captureFormDrafts[nextType] = { ...captureDraft };
      if (nextType === "task" && ((captureDraft.projectId && !state.projects.some((item) => item.id === captureDraft.projectId)) || (captureDraft.goalId && !state.goals.some((item) => item.id === captureDraft.goalId)))) {
        notify("โครงการหรือเป้าหมายนี้ไม่อยู่ในข้อมูลตัวอย่างแล้ว");
        return false;
      }
      showCaptureProposal(captureDraft);
      return true;
    },
  });
}

function showCaptureProposal(draft) {
  const typeLabel = CAPTURE_TYPES[draft.type] || CAPTURE_TYPES.task;
  const project = state.projects.find((item) => item.id === draft.projectId);
  const goal = state.goals.find((item) => item.id === draft.goalId);
  const association = draft.type === "task" ? `${project ? `<div><dt>โครงการ</dt><dd>${esc(project.title)}</dd></div>` : ""}${goal ? `<div><dt>เป้าหมาย</dt><dd>${esc(goal.title)}</dd></div>` : ""}` : "";
  const value = draft.type === "bill" || draft.type === "transaction" ? `<div><dt>จำนวนเงิน</dt><dd>${esc(money(draft.amount))}</dd></div>` : "";
  const time = ["task", "event"].includes(draft.type) && draft.time ? `<div><dt>เวลา</dt><dd>${esc(draft.time)}</dd></div>` : "";
  const body = draft.type === "note" && draft.body ? `<div><dt>รายละเอียด</dt><dd>${esc(draft.body)}</dd></div>` : "";
  const taskDomain = draft.type === "task" ? `<div><dt>ด้านที่เกี่ยวข้อง</dt><dd>${esc(DOMAIN_LABELS[draft.domain] || DOMAIN_LABELS.work)}</dd></div>` : "";
  const transactionDetails = draft.type === "transaction" ? `<div><dt>ชนิดรายการ</dt><dd>${draft.transactionType === "income" ? "รายรับ" : "รายจ่าย"}</dd></div><div><dt>หมวดหมู่</dt><dd>${esc(draft.category || "อื่น ๆ")}</dd></div>` : "";
  const dateSummary = draft.type === "task"
    ? `<div><dt>วันวางแผน</dt><dd>${esc(draft.date ? dateLabel(draft.date, "long") : "ไม่ระบุ")}</dd></div>${draft.dueDate ? `<div><dt>เส้นตาย</dt><dd>${esc(dateLabel(draft.dueDate, "long"))}</dd></div>` : ""}`
    : `<div><dt>${draft.type === "bill" ? "วันครบกำหนด" : "วันที่"}</dt><dd>${esc(dateLabel(draft.date, "long"))}</dd></div>`;
  openDialog({
    title: "ตรวจสอบก่อนบันทึก",
    submitLabel: "ยืนยันรายการ",
    secondaryLabel: "ยกเลิก",
    body: `<p class="proposal-intro">ข้อมูลนี้จะถูกเพิ่มเป็น${esc(typeLabel)}ในพื้นที่ตัวอย่าง</p><dl class="proposal-list"><div><dt>ชื่อรายการ</dt><dd>${esc(draft.title)}</dd></div><div><dt>ประเภท</dt><dd>${esc(typeLabel)}</dd></div>${dateSummary}${time}${value}${taskDomain}${transactionDetails}${body}${association}<div><dt>พื้นที่บันทึก</dt><dd>เบราว์เซอร์เครื่องนี้</dd></div></dl><button class="text-button proposal-edit" type="button" data-action="capture-back">กลับไปแก้ไขรายละเอียด</button>`,
    onSubmit: () => {
      if (!captureDraft || captureDraft !== draft) return false;
      const itemId = newId(draft.type);
      update((current) => {
        if (draft.type === "task") {
          current.tasks.push({ id: itemId, title: draft.title, date: draft.date || "", dueDate: draft.dueDate || "", time: draft.time, duration: draft.time ? 30 : null, domain: draft.domain, status: "open", priority: false, projectId: draft.projectId, goalId: draft.goalId });
        } else if (draft.type === "event") {
          current.events.push({ id: itemId, title: draft.title, date: draft.date, time: draft.time, duration: draft.time ? 30 : 0 });
        } else if (draft.type === "bill") {
          current.bills.push({ id: itemId, title: draft.title, amount: draft.amount, dueDate: draft.date, paid: false });
        } else if (draft.type === "note") {
          current.notes.push({ id: itemId, title: draft.title, body: draft.body, date: draft.date });
        } else if (draft.type === "transaction") {
          current.transactions.push({ id: itemId, title: draft.title, type: draft.transactionType, amount: draft.amount || 0, date: draft.date, category: draft.category });
        }
      });
      captureDraft = null;
      captureFormDrafts = {};
      activeCaptureType = null;
      notify("เพิ่มรายการลงในข้อมูลตัวอย่างแล้ว");
      return true;
    },
  });
}

function handleClick(event) {
  const element = event.target.closest("[data-action]");
  if (!element) return;
  const action = element.dataset.action;
  for (const handler of [handleOperations, handleLifeFinance, handleDashboardCalendar]) {
    if (handler(action, element, ctx)) return;
  }
  handleCoreAction(action, element);
}

function handleChange(event) {
  const element = event.target.closest("[data-change]");
  if (!element) return;
  const action = `change:${element.dataset.change}`;
  for (const handler of [handleOperations, handleLifeFinance, handleDashboardCalendar]) {
    if (handler(action, element, ctx)) return;
  }
  if (element.dataset.change === "scope") update((current) => { current.scope = element.value; });
  if (element.dataset.change === "capture-type") {
    const form = element.closest("form");
    const values = Object.fromEntries(new FormData(form).entries());
    const previousType = activeCaptureType || String(values.type || "task");
    const nextType = element.value;
    captureFormDrafts[previousType] = { ...(captureFormDrafts[previousType] || {}), ...values, type: previousType };

    const nextDraft = {
      ...(captureFormDrafts[nextType] || {}),
      title: values.title || "",
      date: Object.hasOwn(values, "date") ? values.date : state.date,
      dueDate: String(values.dueDate || ""),
      time: String(values.time || ""),
      projectId: String(values.projectId || captureDraft?.projectId || "") || null,
      goalId: String(values.goalId || captureDraft?.goalId || "") || null,
      type: nextType,
    };
    activeCaptureType = nextType;
    captureFormDrafts[nextType] = { ...nextDraft };
    openCaptureForm(nextType, nextDraft);
  }
}

function handleInput(event) {
  if (!event.target.closest('[data-change="ops-task-search"]')) return;
  handleChange(event);
}

function handleSubmit(event) {
  if (event.target.id !== "dialog-form") return;
  event.preventDefault();
  if (!event.target.reportValidity()) return;
  const formData = new FormData(event.target);
  const submitHandler = dialogSubmitHandler;
  const result = submitHandler?.(formData);
  if (result !== false && submitHandler === dialogSubmitHandler) closeDialog();
}

app.addEventListener("click", handleClick);
app.addEventListener("change", handleChange);
app.addEventListener("input", handleInput);
dialog.addEventListener("click", handleClick);
dialog.addEventListener("change", handleChange);
dialog.addEventListener("submit", handleSubmit);
dialog.addEventListener("cancel", () => { dialogSubmitHandler = null; });
dialog.addEventListener("close", () => {
  if (restoreFocusOnClose) {
    if (priorFocus?.isConnected) priorFocus.focus();
    else document.querySelector("#main-content")?.focus({ preventScroll: true });
  }
  priorFocus = null;
  restoreFocusOnClose = true;
});
window.addEventListener("hashchange", () => {
  closeDrawer();
  renderApp();
  document.querySelector("#main-content")?.focus({ preventScroll: true });
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.classList.contains("drawer-open")) closeDrawer();
});
function isValidStoragePayload(value) {
  const incomingState = value?.state;
  return value?.version === 2 && incomingState && typeof incomingState === "object" &&
    typeof incomingState.date === "string" && incomingState.date.length > 0 &&
    STATE_ARRAY_FIELDS.every((field) => Array.isArray(incomingState[field]));
}

function handleStorage(event) {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    const incoming = JSON.parse(event.newValue);
    if (!isValidStoragePayload(incoming)) return;
    Object.keys(state).forEach((key) => delete state[key]);
    Object.assign(state, incoming.state);
    renderApp();
    notify("อัปเดตข้อมูลจากหน้าต่างเบราว์เซอร์อื่นแล้ว");
  } catch {
    // Ignore malformed values from other tabs and retain the current view.
  }
}

window.addEventListener("storage", handleStorage);

if (!location.hash) location.hash = "#/today";
else renderApp();

import { SAMPLE_DATE } from "./data.mjs";

const DAY_NAMES = ["จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา."];

function sameDate(left, right) {
  return left === right;
}

function weekdayMondayFirst(isoDate) {
  return (new Date(`${isoDate}T12:00:00Z`).getUTCDay() + 6) % 7;
}

function monthDate(isoDate, delta) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const firstOfTarget = new Date(Date.UTC(year, month - 1 + delta, 1));
  const lastDay = new Date(Date.UTC(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth() + 1, 0)).getUTCDate();
  firstOfTarget.setUTCDate(Math.min(day, lastDay));
  return firstOfTarget.toISOString().slice(0, 10);
}

function addDays(isoDate, amount) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

function listItems(state, date) {
  const blocks = state.blocks
    .filter((item) => sameDate(item.date, date))
    .map((item) => {
      const linkedTask = state.tasks.find((task) => task.id === item.taskId);
      const status = linkedTask?.status === "done" ? "ช่วงเวลาของงาน · เสร็จแล้ว" : "ช่วงเวลาของงาน";
      const deadline = linkedTask?.dueDate === date ? " · เส้นตายงาน" : "";
      return { ...item, title: linkedTask?.title || item.title, kind: "task", detail: `${status}${deadline}`, id: `block:${item.id}` };
    });
  const scheduledTaskIds = new Set(state.blocks.filter((item) => sameDate(item.date, date)).map((item) => item.taskId));
  const events = state.events
    .filter((item) => sameDate(item.date, date))
    .map((item) => ({ ...item, kind: "event", detail: "กิจกรรม", id: `event:${item.id}` }));
  const unscheduledTasks = state.tasks
    .filter((item) => sameDate(item.date, date) && !scheduledTaskIds.has(item.id))
    .map((item) => {
      const plannedDetail = item.status === "done" ? "ทำเสร็จแล้ว" : item.time ? "งานตามเวลา" : "งานที่ยังไม่กำหนดเวลา";
      return { ...item, taskId: item.id, kind: "task", detail: `${plannedDetail}${item.dueDate === date ? " · เส้นตายงาน" : ""}`, id: `task:${item.id}` };
    });
  const deadlineTasks = state.tasks
    .filter((item) => sameDate(item.dueDate, date) && !sameDate(item.date, date) && !scheduledTaskIds.has(item.id))
    .map((item) => ({ ...item, taskId: item.id, time: "", duration: 0, kind: "task", detail: item.status === "done" ? "เส้นตายงาน · ทำเสร็จแล้ว" : "เส้นตายงาน", id: `deadline:${item.id}` }));
  const bills = state.bills
    .filter((item) => sameDate(item.dueDate, date))
    .map((item) => ({ ...item, date: item.dueDate, time: "", duration: 0, kind: "bill", detail: item.paid ? "ชำระแล้ว" : "ครบกำหนด", id: `bill:${item.id}` }));
  return [...blocks, ...events, ...unscheduledTasks, ...deadlineTasks, ...bills]
    .sort((left, right) => (left.time || "99:99").localeCompare(right.time || "99:99"));
}

function shortClock(time, duration = 0) {
  if (!time) return "ทั้งวัน";
  const [hour, minute] = time.split(":").map(Number);
  const end = new Date(Date.UTC(2026, 0, 1, hour, minute + Number(duration || 0)));
  const endTime = `${String(end.getUTCHours()).padStart(2, "0")}:${String(end.getUTCMinutes()).padStart(2, "0")}`;
  return `${time}–${endTime}`;
}

function minutesOfDay(time) {
  if (!/^\d{2}:\d{2}$/.test(time || "")) return null;
  const [hours, minutes] = time.split(":").map(Number);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function isISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function itemIcon(kind, ctx) {
  return `<span class="calendar-kind calendar-kind-${kind}" aria-hidden="true">${ctx.icon(kind === "event" ? "calendar" : kind === "bill" ? "wallet" : "check", 14)}</span>`;
}

function eventRows(state, date, ctx) {
  const items = listItems(state, date);
  if (!items.length) return `<p class="empty muted">วันนี้ยังไม่มีรายการ</p>`;
  return `<ol class="agenda-list">${items.map((item) => `
    <li class="agenda-row">
      <span class="agenda-time">${ctx.esc(shortClock(item.time, item.duration))}</span>
      <span class="agenda-node" aria-hidden="true"></span>
      <div class="agenda-content">
        <div class="agenda-title-line">${itemIcon(item.kind, ctx)}<p class="agenda-title">${ctx.esc(item.title)}</p></div>
        <p class="agenda-detail">${ctx.esc(item.detail)}</p>
      </div>
    </li>`).join("")}</ol>`;
}

function calendarItemRows(state, date, ctx, cap = 2) {
  const items = listItems(state, date);
  return {
    rows: items.slice(0, cap).map((item) => `<div class="month-item" title="${ctx.esc(item.title)}">${itemIcon(item.kind, ctx)}<span>${ctx.esc(item.title)}</span></div>`).join(""),
    extra: Math.max(0, items.length - cap),
    count: items.length,
  };
}

function renderToday(ctx) {
  const { state } = ctx;
  const date = state.date;
  const tasks = state.tasks.filter((task) => sameDate(task.date, date));
  const priorities = tasks.filter((task) => task.priority).slice(0, 3);
  const otherTasks = tasks.filter((task) => !priorities.includes(task));
  const todaySchedule = listItems(state, date);
  const completeCount = tasks.filter((task) => task.status === "done").length;
  const goal = state.goals.find((item) => item.id === "goal-work") || state.goals[0];
  const visibleHabits = state.habits.slice(0, 3);
  const comingBills = state.bills.filter((bill) => !bill.paid).sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 2);
  const note = state.notes.find((item) => item.date === date);
  const firstName = state.profile?.name || "คุณ";

  return `
    <section class="today-hero" aria-labelledby="today-title">
      <div class="today-greeting">
        <p class="eyebrow">${ctx.esc(ctx.dateLabel(date, "long"))}</p>
        <h1 id="today-title">วันนี้</h1>
        <h2>มีพื้นที่ให้สิ่งสำคัญ</h2>
        <p class="hero-description">สวัสดี${ctx.esc(firstName)} เลือกงานที่อยากใส่ใจ แล้วค่อย ๆ ทำไปทีละอย่าง</p>
        <div class="today-date-tools" aria-label="เลือกวันที่สำหรับดูแผน">
          <button class="icon-button" data-action="date-prev" data-step="day" aria-label="วันก่อนหน้า">${ctx.icon("chevron-left", 17)}</button>
          <button class="date-today" data-action="date-today">ไปยังวันตัวอย่าง</button>
          <button class="icon-button" data-action="date-next" data-step="day" aria-label="วันถัดไป">${ctx.icon("chevron-right", 17)}</button>
        </div>
      </div>
      <div class="hero-action"><button class="button primary" data-action="capture" data-type="task">${ctx.icon("plus", 18)} เพิ่มรายการ</button></div>
      <div class="today-metrics" aria-label="ภาพรวมตามวันที่เลือก">
        <div class="today-metric"><span class="metric-number">${tasks.length}</span><span>งานในวันที่เลือก</span></div>
        <div class="today-metric"><span class="metric-number">${completeCount}<span class="metric-divider">/</span>${tasks.length || 0}</span><span>เสร็จแล้วในวันนั้น</span></div>
        <div class="today-metric"><span class="metric-number">${todaySchedule.length}</span><span>รายการในตาราง</span></div>
      </div>
      <div class="hero-orb" aria-hidden="true"></div>
    </section>

    <div class="today-main-grid">
      <section class="card focus-card" aria-labelledby="focus-title">
        <div class="card-head">
          <div><p class="eyebrow">สิ่งสำคัญในวันที่เลือก</p><h2 id="focus-title">งานที่อยากทำให้สำเร็จ</h2></div>
          <button class="button ghost small" data-action="navigate" data-route="tasks">ดูงานทั้งหมด <span aria-hidden="true">→</span></button>
        </div>
        ${priorities.length ? `<ul class="focus-list">${priorities.map((task) => `
          <li class="focus-row ${task.status === "done" ? "is-done" : ""}">
            <button class="check-button" data-action="task-toggle" data-id="${ctx.esc(task.id)}" aria-label="${task.status === "done" ? "ทำเครื่องหมายว่ายังไม่เสร็จ" : "ทำเครื่องหมายว่าเสร็จแล้ว"}: ${ctx.esc(task.title)}" aria-pressed="${task.status === "done"}">${task.status === "done" ? ctx.icon("check", 15) : ""}</button>
            <span class="focus-copy"><span class="focus-title">${ctx.esc(task.title)}</span><span class="focus-meta">${ctx.esc(task.time || "ยังไม่กำหนดเวลา")} · ${ctx.esc(task.domain === "health" ? "สุขภาพ" : task.domain === "work" ? "งาน" : "ส่วนตัว")}</span></span>
            <span class="pill ${task.status === "done" ? "success" : "priority-pill"}">${task.status === "done" ? "เสร็จแล้ว" : "สำคัญ"}</span>
          </li>`).join("")}</ul>` : `<div class="empty-focus"><span class="empty-mark">${ctx.icon("sparkle", 18)}</span><div><strong>ยังไม่มีงานสำคัญในวันที่เลือก</strong><p>เพิ่มงานหนึ่งอย่างเพื่อเริ่มต้น</p><button class="text-button" data-action="capture" data-type="task">เพิ่มงาน</button></div></div>`}
        ${otherTasks.length ? `<div class="other-tasks"><div class="subsection-head"><h3>รายการอื่น</h3><span class="muted">${otherTasks.length} รายการ</span></div><ul class="compact-task-list">${otherTasks.map((task) => `
          <li class="compact-task ${task.status === "done" ? "is-done" : ""}"><button class="check-button small-check" data-action="task-toggle" data-id="${ctx.esc(task.id)}" aria-label="${task.status === "done" ? "ทำเครื่องหมายว่ายังไม่เสร็จ" : "ทำเครื่องหมายว่าเสร็จแล้ว"}: ${ctx.esc(task.title)}" aria-pressed="${task.status === "done"}">${task.status === "done" ? ctx.icon("check", 13) : ""}</button><span>${ctx.esc(task.title)}</span>${task.status === "done" ? `<span class="done-label">เสร็จแล้ว</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        <div class="focus-footer"><span>${priorities.length ? `เลือกไว้ ${priorities.length} งาน` : "เริ่มจากงานเดียวก็พอ"}</span><button class="text-button" data-action="capture" data-type="task">+ เพิ่มงาน</button></div>
      </section>

      <section class="card schedule-card" aria-labelledby="schedule-title">
        <div class="card-head"><div><p class="eyebrow">จังหวะของวัน</p><h2 id="schedule-title">ตารางตามวันที่เลือก</h2></div><button class="icon-button subtle-icon" data-action="navigate" data-route="calendar" aria-label="เปิดปฏิทิน">${ctx.icon("arrow", 18)}</button></div>
        ${eventRows(state, date, ctx)}
        <div class="schedule-footer"><span>เวลาเรียงตามรายการที่กำหนด</span><button class="text-button" data-action="navigate" data-route="calendar">เปิดปฏิทิน</button></div>
      </section>
    </div>

    <section class="support-grid" aria-label="ภาพรวมชีวิตประจำวัน">
      <article class="card support-card goal-card">
        <div class="support-title"><span class="support-mark lavender-mark">${ctx.icon("target", 17)}</span><div><p class="eyebrow">เป้าหมายที่กำลังเดินหน้า</p><h2>เป้าหมาย</h2></div><button class="icon-button" data-action="navigate" data-route="goals" aria-label="ดูเป้าหมาย">${ctx.icon("arrow", 17)}</button></div>
        ${goal ? `<p class="goal-name">${ctx.esc(goal.title)}</p><div class="goal-statline"><strong>${ctx.esc(String(goal.current))} <span>/ ${ctx.esc(String(goal.target))} ${ctx.esc(goal.unit)}</span></strong><span>${Math.min(100, Math.round((goal.current / Math.max(goal.target, 1)) * 100))}%</span></div><div class="progress"><span style="width:${Math.min(100, Math.round((goal.current / Math.max(goal.target, 1)) * 100))}%"></span></div><p class="support-foot">กำหนดไว้ ${ctx.esc(ctx.dateLabel(goal.dueDate, "short"))}</p>` : `<p class="muted">ยังไม่มีเป้าหมาย</p>`}
      </article>

      <article class="card support-card habit-card">
        <div class="support-title"><span class="support-mark teal-mark">${ctx.icon("sparkle", 17)}</span><div><p class="eyebrow">ทำเล็ก ๆ อย่างสม่ำเสมอ</p><h2>กิจวัตร</h2></div><button class="icon-button" data-action="navigate" data-route="life" aria-label="ดูกิจวัตร">${ctx.icon("arrow", 17)}</button></div>
        <ul class="support-list">${visibleHabits.map((habit) => {
          const checked = habit.checks.includes(date);
          return `<li class="support-row"><button class="check-button habit-check ${checked ? "checked" : ""}" data-action="habit-toggle" data-id="${ctx.esc(habit.id)}" aria-label="${checked ? "นำออกจาก" : "บันทึก"}กิจวัตร ${ctx.esc(habit.title)}" aria-pressed="${checked}">${checked ? ctx.icon("check", 13) : ""}</button><span class="${checked ? "habit-done" : ""}">${ctx.esc(habit.title)}</span></li>`;
        }).join("")}</ul>
      </article>

      <article class="card support-card bills-card">
        <div class="support-title"><span class="support-mark gold-mark">${ctx.icon("wallet", 17)}</span><div><p class="eyebrow">รายการใกล้ถึงกำหนด</p><h2>บิลที่ต้องชำระ</h2></div><button class="icon-button" data-action="navigate" data-route="finance" aria-label="ดูการเงิน">${ctx.icon("arrow", 17)}</button></div>
        ${comingBills.length ? `<ul class="bill-list">${comingBills.map((bill) => `<li class="bill-row"><button class="bill-check" data-action="bill-toggle" data-id="${ctx.esc(bill.id)}" aria-label="ทำเครื่องหมายว่าชำระ ${ctx.esc(bill.title)} แล้ว">${ctx.icon("check", 12)}</button><span class="bill-copy"><strong>${ctx.esc(bill.title)}</strong><small>ครบกำหนด ${ctx.esc(ctx.dateLabel(bill.dueDate, "short"))}</small></span><strong class="bill-amount">${ctx.esc(ctx.money(bill.amount))}</strong></li>`).join("")}</ul>` : `<p class="muted empty">ไม่มีบิลที่รอชำระ</p>`}
      </article>

      <article class="card support-card note-card">
        <div class="support-title"><span class="support-mark note-mark">${ctx.icon("note", 17)}</span><div><p class="eyebrow">เก็บความคิดไว้ตรงนี้</p><h2>บันทึกสั้น</h2></div><button class="icon-button" data-action="edit-note" aria-label="แก้ไขบันทึก">${ctx.icon("edit", 17)}</button></div>
        <p class="note-preview">${note ? ctx.esc(note.body || "ยังไม่มีรายละเอียด") : "ยังไม่มีบันทึกสำหรับวันนี้"}</p>
        <button class="text-button note-link" data-action="edit-note">${note ? "แก้ไขบันทึก" : "เขียนบันทึก"} <span aria-hidden="true">→</span></button>
      </article>
    </section>`;
}

function renderCalendarHeader(ctx, label) {
  const view = ctx.state.calendarView;
  return `${ctx.header("ปฏิทิน", "มองเห็นนัดหมาย งาน และวันครบกำหนดในที่เดียว", `
      <div class="calendar-controls">
        <div class="date-stepper" aria-label="เปลี่ยนช่วงเวลา">
          <button class="icon-button" data-action="date-prev" aria-label="ช่วงเวลาก่อนหน้า">${ctx.icon("chevron-left", 18)}</button>
          <button class="date-today" data-action="date-today">วันนี้</button>
          <button class="icon-button" data-action="date-next" aria-label="ช่วงเวลาถัดไป">${ctx.icon("chevron-right", 18)}</button>
        </div>
        <strong class="calendar-period">${ctx.esc(label)}</strong>
        <div class="segmented" role="group" aria-label="มุมมองปฏิทิน">
          ${[["month", "เดือน"], ["week", "สัปดาห์"], ["day", "วัน"]].map(([key, title]) => `<button data-action="set-calendar-view" data-view="${key}" aria-pressed="${view === key}" class="${view === key ? "active" : ""}">${title}</button>`).join("")}
        </div>
      </div>`)}
    `;
}

function renderMonth(ctx) {
  const selected = ctx.state.date;
  const [year, month] = selected.split("-").map(Number);
  const first = `${selected.slice(0, 7)}-01`;
  const start = addDays(first, -weekdayMondayFirst(first));
  const monthLength = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const totalCells = Math.ceil((weekdayMondayFirst(first) + monthLength) / 7) * 7;
  const cells = Array.from({ length: totalCells }, (_, index) => addDays(start, index));
  return `<div class="calendar-layout month-layout">
    <section class="card calendar-card" aria-label="ปฏิทินรายเดือน">
      <div class="month-weekdays" aria-hidden="true">${DAY_NAMES.map((day) => `<span>${day}</span>`).join("")}</div>
      <div class="month-grid">${cells.map((date) => {
        const [cellYear, cellMonth] = date.split("-").map(Number);
        const sameMonth = cellMonth === month && cellYear === year;
        const items = calendarItemRows(ctx.state, date, ctx);
        const today = date === SAMPLE_DATE;
        return `<div class="month-day ${sameMonth ? "" : "other-month"} ${today ? "is-today" : ""} ${date === selected ? "is-selected" : ""}">
          <button class="day-number" data-action="select-date" data-date="${date}" aria-label="เลือกวันที่ ${ctx.esc(ctx.dateLabel(date, "long"))}" aria-pressed="${date === selected}">${Number(date.slice(-2))}</button>
          <div class="month-items">${items.rows}</div><span class="mobile-day-count">${items.count ? `${items.count} รายการ` : "ว่าง"}</span>
          ${items.extra ? `<button class="month-more" data-action="select-date" data-date="${date}" data-view="day" aria-label="ดูอีก ${items.extra} รายการในวันที่ ${ctx.esc(ctx.dateLabel(date, "short"))}">+${items.extra} รายการ</button>` : ""}
        </div>`;
      }).join("")}</div>
      <div class="calendar-legend"><span>${ctx.icon("check", 13)} งาน</span><span>${ctx.icon("calendar", 13)} กิจกรรม</span><span>${ctx.icon("wallet", 13)} วันครบกำหนด</span></div>
    </section>
    <aside class="card agenda-card" aria-labelledby="agenda-title">
      <div class="card-head"><div><p class="eyebrow">รายการที่เลือก</p><h2 id="agenda-title">${ctx.esc(ctx.dateLabel(selected, "short"))}</h2></div><button class="button ghost small" data-action="set-calendar-view" data-view="day">ดูวัน</button></div>
      ${eventRows(ctx.state, selected, ctx)}
      <button class="button secondary wide-button" data-action="capture" data-type="task">${ctx.icon("plus", 16)} เพิ่มรายการวันนี้</button>
    </aside>
  </div>`;
}

function mondayOf(isoDate) {
  return addDays(isoDate, -weekdayMondayFirst(isoDate));
}

function renderWeek(ctx) {
  const monday = mondayOf(ctx.state.date);
  const days = Array.from({ length: 7 }, (_, index) => addDays(monday, index));
  return `<div class="week-layout">${days.map((date, index) => {
      const items = listItems(ctx.state, date);
      return `<section class="card week-day ${date === ctx.state.date ? "selected-day" : ""} ${date === SAMPLE_DATE ? "is-today" : ""}">
        <button class="week-day-head" data-action="select-date" data-date="${date}" aria-pressed="${date === ctx.state.date}"><span>${DAY_NAMES[index]}</span><strong>${Number(date.slice(-2))}</strong><span class="week-date">${ctx.esc(ctx.dateLabel(date, "month"))}</span></button>
        <div class="week-day-items">${items.length ? items.slice(0, 4).map((item) => `<div class="week-item"><span class="week-item-time">${ctx.esc(item.time || "ทั้งวัน")}</span><span class="week-item-title">${ctx.esc(item.title)}</span></div>`).join("") : `<p class="muted empty">ไม่มีรายการ</p>`}${items.length > 4 ? `<button class="month-more" data-action="select-date" data-date="${date}" data-view="day">อีก ${items.length - 4} รายการ</button>` : ""}</div>
      </section>`;
    }).join("")}</div>`;
}

function renderDayTimeline(items, ctx, date) {
  const timedItems = items
    .map((item) => ({ item, start: minutesOfDay(item.time) }))
    .filter((entry) => entry.start !== null);
  const allDayItems = items.filter((item) => !item.time);
  const slots = Array.from({ length: 48 }, (_, index) => {
    const start = index * 30;
    const time = `${String(Math.floor(start / 60)).padStart(2, "0")}:${String(start % 60).padStart(2, "0")}`;
    const occupying = timedItems.filter(({ item, start: itemStart }) => {
      const duration = Math.max(30, Number(item.duration) || 30);
      return itemStart < start + 30 && itemStart + duration > start;
    });
    const starting = occupying.filter(({ start: itemStart }) => itemStart >= start && itemStart < start + 30);
    const content = starting.length
      ? starting.map(({ item }) => `<article class="day-time-entry" data-calendar-entry="${ctx.esc(item.taskId || item.id)}"><span class="day-time-entry-icon">${itemIcon(item.kind, ctx)}</span><span class="day-time-entry-copy"><strong>${ctx.esc(item.title)}</strong><small>${ctx.esc(shortClock(item.time, item.duration))} · ${ctx.esc(item.detail)}</small></span></article>`).join("")
      : occupying.length
        ? `<span class="day-time-continuation" aria-hidden="true">ช่วงเวลาต่อเนื่อง</span>`
        : `<button type="button" class="day-time-add" data-action="calendar-add-task" data-date="${ctx.esc(date)}" data-time="${time}" aria-label="เพิ่มงานเวลา ${time}"><span class="day-time-add-mark" aria-hidden="true">+</span><span>เพิ่มงาน</span></button>`;
    return `<div class="day-time-row" data-time="${time}" ${time === "08:00" ? "data-scroll-anchor" : ""}><span class="day-time-label">${time}</span><div class="day-time-cell ${starting.length || occupying.length ? "occupied" : ""}">${content}</div></div>`;
  }).join("");
  const allDay = allDayItems.length
    ? `<section class="day-all-day" aria-labelledby="day-all-day-title"><h3 id="day-all-day-title">ทั้งวันและวันครบกำหนด</h3><ul>${allDayItems.map((item) => `<li class="day-all-day-row" data-calendar-entry="${ctx.esc(item.taskId || item.id)}">${itemIcon(item.kind, ctx)}<span><strong>${ctx.esc(item.title)}</strong><small>${ctx.esc(item.detail)}${item.kind === "bill" ? ` · ${ctx.esc(ctx.money(item.amount))}` : ""}</small></span></li>`).join("")}</ul></section>`
    : "";

  return `<section class="card day-timeline-card" aria-labelledby="day-timeline-title">
    <div class="card-head"><div><p class="eyebrow">วางแผนทุกครึ่งชั่วโมง</p><h2 id="day-timeline-title">ตารางเวลา</h2></div><span class="pill">30 นาที / ช่อง</span></div>
    <p class="day-timeline-hint">คลิกหรือแตะช่วงเวลาว่างเพื่อร่างงาน ระบบจะบันทึกหลังตรวจสอบและยืนยันเท่านั้น</p>
    ${allDay}
    <div class="day-time-scroll" data-day-timeline data-date="${ctx.esc(date)}" role="group" aria-label="ตารางเวลา 24 ชั่วโมง">${slots}</div>
  </section>`;
}

function renderDay(ctx) {
  const selected = ctx.state.date;
  const items = listItems(ctx.state, selected);
  return `<div class="day-layout">
      ${renderDayTimeline(items, ctx, selected)}
      <aside class="card day-side-card" aria-labelledby="day-agenda-title"><div class="card-head"><div><p class="eyebrow">รายการในวันที่เลือก</p><h2 id="day-agenda-title">${items.length} รายการ</h2></div>${ctx.icon("calendar", 20)}</div>${eventRows(ctx.state, selected, ctx)}<p class="day-side-copy">รายการเดิมแสดงตามเวลาที่วางไว้ เลือกช่วงเวลาว่างเพื่อร่างงานใหม่</p><button class="button secondary wide-button" data-action="capture" data-type="task">${ctx.icon("plus", 16)} เพิ่มงานวันนี้</button><button class="button ghost wide-button" data-action="set-calendar-view" data-view="month">กลับไปดูทั้งเดือน</button></aside>
    </div>`;
}

function renderCalendar(ctx) {
  const view = ctx.state.calendarView || "day";
  let label;
  if (view === "month") label = ctx.dateLabel(ctx.state.date, "month");
  else if (view === "week") label = (() => {
    const start = mondayOf(ctx.state.date);
    return `${ctx.dateLabel(start, "short")} – ${ctx.dateLabel(addDays(start, 6), "short")}`;
  })();
  else label = ctx.dateLabel(ctx.state.date, "long");

  return `${renderCalendarHeader(ctx, label)}${view === "month" ? renderMonth(ctx) : view === "week" ? renderWeek(ctx) : renderDay(ctx)}`;
}

export function renderDashboardCalendar(route, ctx) {
  if (route === "today") return renderToday(ctx);
  if (route === "calendar") return renderCalendar(ctx);
  return null;
}

function editNote(ctx) {
  const note = ctx.state.notes.find((item) => item.date === ctx.state.date);
  ctx.openDialog({
    title: note ? "แก้ไขบันทึกวันนี้" : "เขียนบันทึกวันนี้",
    submitLabel: note ? "บันทึกการแก้ไข" : "บันทึก",
    body: `<label class="field"><span>หัวข้อ</span><input name="title" maxlength="100" value="${ctx.esc(note?.title || "บันทึกประจำวัน")}" required /></label><label class="field"><span>บันทึก</span><textarea name="body" rows="4" maxlength="1000" placeholder="เขียนสิ่งที่อยากจำไว้">${ctx.esc(note?.body || "")}</textarea></label>`,
    onSubmit: (formData) => {
      const title = String(formData.get("title") || "").trim();
      const body = String(formData.get("body") || "").trim();
      if (!title) return false;
      ctx.update((state) => {
        const existing = state.notes.find((item) => item.date === state.date);
        if (existing) Object.assign(existing, { title, body });
        else state.notes.push({ id: `note-${Date.now()}`, title, body, date: state.date });
      });
      ctx.notify("บันทึกข้อมูลในเครื่องแล้ว");
      return true;
    },
  });
}

export function handleDashboardCalendar(action, element, ctx) {
  if (action === "calendar-add-task") {
    const date = element.dataset.date || "";
    const time = element.dataset.time || "";
    if (!isISODate(date) || !/^(?:[01]\d|2[0-3]):(?:00|30)$/.test(time)) return true;
    ctx.capture("task", { date, time });
    return true;
  }
  if (action === "edit-note") {
    editNote(ctx);
    return true;
  }
  if (action === "date-prev" || action === "date-next") {
    const direction = action === "date-prev" ? -1 : 1;
    ctx.update((state) => {
      if (element.dataset.step === "day") state.date = addDays(state.date, direction);
      else if (state.calendarView === "month") state.date = monthDate(state.date, direction);
      else state.date = addDays(state.date, direction * (state.calendarView === "week" ? 7 : 1));
    });
    return true;
  }
  if (action === "date-today") {
    ctx.update((state) => { state.date = SAMPLE_DATE; });
    return true;
  }
  if (action === "set-calendar-view") {
    const view = element.dataset.view;
    if (!["month", "week", "day"].includes(view)) return true;
    ctx.update((state) => { state.calendarView = view; });
    return true;
  }
  if (action === "select-date") {
    const nextDate = element.dataset.date;
    if (!isISODate(nextDate)) return true;
    ctx.update((state) => {
      state.date = nextDate;
      if (element.dataset.view === "day") state.calendarView = "day";
    });
    return true;
  }
  return false;
}

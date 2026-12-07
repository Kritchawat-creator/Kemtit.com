const DOMAIN_LABELS = {
  work: "งาน",
  health: "สุขภาพ",
  finance: "การเงิน",
  growth: "การพัฒนาตนเอง",
  family: "ครอบครัว",
  relationships: "ความสัมพันธ์",
};
const INSIGHT_TABS = [
  ["overview", "ภาพรวม"],
  ["productivity", "งาน"],
  ["time", "เวลา"],
  ["finance", "การเงิน"],
  ["goals", "เป้าหมาย"],
  ["routine", "กิจวัตร"],
  ["lifeBalance", "ชีวิต"],
];

const STYLE = `<style>
.lf-route{display:grid;gap:18px;min-width:0;max-width:100%;color:var(--ink,#292633)}
.lf-route *{box-sizing:border-box;min-width:0}
.lf-grid-2,.lf-grid-3,.lf-grid-4,.lf-finance-summary,.lf-review-metrics{display:grid;gap:14px;min-width:0}
.lf-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.lf-grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.lf-grid-4,.lf-finance-summary{grid-template-columns:repeat(4,minmax(0,1fr))}
.lf-review-metrics{grid-template-columns:repeat(3,minmax(0,1fr))}
.lf-card{padding:18px;min-width:0}
.lf-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px}
.lf-card-head h2,.lf-card-head h3,.lf-card h2,.lf-card h3{margin:0;line-height:1.4}
.lf-card-head p{margin:3px 0 0}
.lf-eyebrow{margin:0 0 3px;color:var(--muted,#777284);font-size:12px;line-height:1.5}
.lf-muted{color:var(--muted,#777284);font-size:13px;line-height:1.65}
.lf-footnote{margin:10px 0 0;color:var(--muted,#777284);font-size:12px;line-height:1.6}
.lf-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.lf-metric{padding:16px;border:1px solid var(--line,#e8e5ef);border-radius:12px;background:#fff;min-width:0}
.lf-metric-label{display:block;color:var(--muted,#777284);font-size:12px;line-height:1.5}
.lf-metric-value{display:block;margin-top:6px;font-size:clamp(19px,2vw,25px);font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.lf-metric-detail{display:block;margin-top:4px;color:var(--muted,#777284);font-size:12px;line-height:1.5}
.lf-positive{color:#267a66}.lf-negative{color:#a54848}
.lf-progress-copy{display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin:8px 0 6px;font-size:13px;font-variant-numeric:tabular-nums}
.lf-progress-track{height:8px;width:100%;overflow:hidden;border-radius:99px;background:#efedf4}
.lf-progress-fill{display:block;height:100%;max-width:100%;border-radius:inherit;background:#8873d4}
.lf-goal-card{display:flex;flex-direction:column;gap:9px;height:100%}
.lf-goal-card-button{display:block;width:100%;padding:0;border:0;background:transparent;text-align:left;color:inherit;cursor:pointer;font:inherit}
.lf-goal-tags{display:inline-flex;flex-wrap:wrap;align-items:center;gap:5px}
.lf-goal-period-group{display:grid;gap:10px;min-width:0}
.lf-goal-period-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.lf-goal-period-head h2{margin:0;font-size:16px;line-height:1.5}
.lf-goal-scope{width:max-content;max-width:100%;margin-bottom:0}
.lf-goal-card-button:focus-visible,.lf-route button:focus-visible,.lf-route a:focus-visible,.lf-route summary:focus-visible,.lf-route input:focus-visible,.lf-route select:focus-visible,.lf-route textarea:focus-visible{outline:3px solid #b9a8f5;outline-offset:2px}
.lf-goal-title{display:block;font-weight:600;line-height:1.55;overflow-wrap:anywhere}
.lf-meta-row,.lf-row{display:flex;align-items:center;gap:10px;min-width:0}
.lf-meta-row{justify-content:space-between;color:var(--muted,#777284);font-size:12px}
.lf-stack{display:grid;gap:12px;min-width:0}
.lf-list{display:grid;gap:0;margin:0;padding:0;list-style:none}
.lf-list-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line,#e8e5ef)}
.lf-list-row:last-child{border-bottom:0;padding-bottom:0}
.lf-list-copy{flex:1;min-width:0}
.lf-list-copy strong,.lf-list-copy span{display:block;overflow-wrap:anywhere}
.lf-list-copy strong{font-size:14px;font-weight:500;line-height:1.55}
.lf-list-copy span{margin-top:2px;color:var(--muted,#777284);font-size:12px;line-height:1.5}
.lf-status-pill,.lf-domain-pill{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:4px 9px;background:#f2f0f8;color:#5e586d;font-size:11px;line-height:1.4;white-space:nowrap}
.lf-inline-button{flex:none;min-height:36px}
.lf-checkbox{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;flex:none;border:1px solid #d9d5e4;border-radius:9px;background:#fff;color:#604bc1;cursor:pointer}
.lf-checkbox[aria-pressed="true"]{border-color:#b9a8f5;background:#f3f0ff}
.lf-check-icon{font-size:16px;line-height:1}
.lf-week-scroll,.lf-table-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain}
.lf-week-table,.lf-data-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.lf-week-table{min-width:510px}
.lf-week-table th,.lf-week-table td{padding:9px 8px;border-bottom:1px solid var(--line,#e8e5ef);text-align:center;font-size:12px}
.lf-week-table th:first-child,.lf-week-table td:first-child{text-align:left;position:sticky;left:0;background:#fff;z-index:1;min-width:150px}
.lf-week-table th{font-weight:500;color:var(--muted,#777284)}
.lf-week-dot{display:inline-flex;width:25px;height:25px;align-items:center;justify-content:center;border:1px solid #dedbe6;border-radius:50%;color:#817b8e;font-size:11px}
.lf-week-dot.is-checked{border-color:#c5baf2;background:#f3f0ff;color:#624bbc}
.lf-data-table{min-width:520px}
.lf-data-table th,.lf-data-table td{padding:11px 10px;border-bottom:1px solid var(--line,#e8e5ef);text-align:left;vertical-align:top;font-size:13px}
.lf-data-table th{color:var(--muted,#777284);font-size:12px;font-weight:500;white-space:nowrap}
.lf-data-table td:last-child,.lf-data-table th:last-child{text-align:right}
.lf-data-table tr:last-child td{border-bottom:0}
.lf-tab-row{display:flex;gap:6px;max-width:100%;padding:3px 0 8px;overflow-x:auto;overscroll-behavior-inline:contain;border-bottom:1px solid var(--line,#e8e5ef)}
.lf-tab{flex:none;padding:8px 12px;border:0;border-radius:9px;background:transparent;color:var(--secondary,#605b6c);font:inherit;font-size:13px;cursor:pointer}
.lf-tab[aria-selected="true"],.lf-tab[aria-pressed="true"]{background:#f0ecfb;color:#493991;font-weight:600}
.lf-month-control{display:flex;align-items:center;justify-content:flex-end;gap:8px;min-width:0}
.lf-month-control strong{min-width:130px;text-align:center;font-size:14px;font-variant-numeric:tabular-nums}
.lf-icon-button{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:1px solid var(--line,#e8e5ef);border-radius:9px;background:#fff;color:inherit;cursor:pointer}
.lf-callout{padding:14px 16px;border:1px solid #ebe7f1;border-radius:12px;background:#fbfaff}
.lf-bill-list{display:grid;gap:10px}
.lf-bill-row{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--line,#e8e5ef)}
.lf-bill-row:last-child{border:0;padding-bottom:0}
.lf-bill-copy{flex:1;min-width:0}
.lf-bill-copy strong,.lf-bill-copy span{display:block;overflow-wrap:anywhere}
.lf-bill-copy span{margin-top:2px;color:var(--muted,#777284);font-size:12px}
.lf-attention{color:#936b2f}
.lf-form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lf-field{display:grid;gap:6px;margin:0 0 12px;min-width:0}
.lf-field span{font-size:13px;font-weight:500}
.lf-field input,.lf-field select,.lf-field textarea{width:100%;min-height:42px;padding:9px 11px;border:1px solid #dcd8e5;border-radius:8px;background:#fff;color:inherit;font:inherit;font-size:14px}
.lf-field textarea{min-height:140px;resize:vertical;line-height:1.7}
.lf-disclosure{border-top:1px solid var(--line,#e8e5ef);padding-top:12px}
.lf-disclosure summary{cursor:pointer;font-size:13px;font-weight:500}
.lf-empty{display:grid;gap:6px;padding:18px 0}
.lf-empty p{margin:0}
.lf-link-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.lf-link-card{display:flex;align-items:center;gap:12px;min-height:68px;padding:12px;border:1px solid var(--line,#e8e5ef);border-radius:12px;background:#fff;color:inherit;text-align:left;text-decoration:none;font:inherit;cursor:pointer}
.lf-link-card:hover{background:#fbfaff}
.lf-link-icon{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;flex:none;border-radius:10px;background:#f1edfb;color:#5d4bb2}
.lf-link-copy{flex:1;min-width:0}.lf-link-copy strong,.lf-link-copy span{display:block;overflow-wrap:anywhere}.lf-link-copy span{margin-top:2px;color:var(--muted,#777284);font-size:12px}
.lf-chart{display:grid;grid-template-columns:repeat(7,minmax(25px,1fr));gap:8px;align-items:end;min-height:160px;padding:14px 4px 0}
.lf-chart-col{display:grid;grid-template-rows:1fr auto;gap:7px;align-items:end;height:145px;text-align:center;color:var(--muted,#777284);font-size:11px}
.lf-chart-track{display:flex;width:100%;height:116px;align-items:flex-end;justify-content:center;gap:2px;border-bottom:1px solid var(--line,#e8e5ef)}
.lf-chart-bar{width:min(18px,42%);min-height:2px;border-radius:5px 5px 0 0;background:#9986dd}
.lf-chart-bar.secondary{background:#d8d2eb}
.lf-chart-value{display:block;color:var(--secondary,#605b6c);font-variant-numeric:tabular-nums}
.lf-tab-panel{display:grid;gap:14px;min-width:0}
.lf-review-nav{display:flex;align-items:center;justify-content:space-between;gap:10px}
.lf-review-nav strong{text-align:center;font-size:14px}
.lf-review-stat{padding:14px;border:1px solid var(--line,#e8e5ef);border-radius:11px;background:#fff}
.lf-review-stat strong{display:block;font-size:21px;font-variant-numeric:tabular-nums}
.lf-review-stat span{display:block;margin-top:4px;color:var(--muted,#777284);font-size:12px;line-height:1.5}
.lf-pref-note{padding:11px 13px;border-radius:10px;background:#f6f4fa;color:var(--secondary,#605b6c);font-size:12px;line-height:1.6}
.lf-preview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.lf-preview-tile{display:grid;gap:8px;padding:12px;border:1px solid var(--line,#e8e5ef);border-radius:10px;background:#fff}
.lf-preview-tile h3{margin:0;font-size:14px}
.lf-preview-tile p{margin:0;color:var(--muted,#777284);font-size:12px;line-height:1.6}
.lf-state-example{display:grid;gap:12px;padding:14px;border:1px solid var(--line,#e8e5ef);border-radius:10px;background:#fbfaff}
.lf-spinner{display:inline-block;width:22px;height:22px;border:2px solid #ddd8ee;border-top-color:#725ec5;border-radius:50%;animation:lf-spin .8s linear infinite}
@keyframes lf-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.lf-spinner{animation:none}}
@media(max-width:900px){.lf-grid-4,.lf-finance-summary,.lf-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lf-grid-3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.lf-route{gap:14px}.lf-grid-2,.lf-grid-3,.lf-grid-4,.lf-finance-summary,.lf-review-metrics{grid-template-columns:minmax(0,1fr)}.lf-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.lf-metric{padding:13px}.lf-metric-value{font-size:19px}.lf-card{padding:15px}.lf-form-row,.lf-link-grid,.lf-preview-grid{grid-template-columns:minmax(0,1fr)}.lf-card-head{gap:8px}.lf-month-control{justify-content:space-between}.lf-month-control strong{min-width:0;flex:1}.lf-chart{gap:4px}.lf-chart-col{font-size:10px}}
</style>`;

function rows(value) {
  return Array.isArray(value) ? value : [];
}

function number(value) {
  const result = Number(value);
  return Number.isFinite(result) ? result : 0;
}

function safeDate(value, fallback = "2026-10-10") {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return fallback;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? value : fallback;
}

function addDays(isoDate, amount) {
  const date = new Date(`${safeDate(isoDate)}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

function startOfWeek(isoDate) {
  const date = safeDate(isoDate);
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return addDays(date, -((day + 6) % 7));
}

function weekDates(isoDate) {
  const start = startOfWeek(isoDate);
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function monthKey(value) {
  const date = safeDate(value);
  return date.slice(0, 7);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(number(value));
}

function safeMonth(value, fallbackDate) {
  return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value) ? value : monthKey(fallbackDate);
}

function shiftMonth(value, amount) {
  const key = typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value) ? value : monthKey(value);
  const [year, month] = key.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1 + amount, 1, 12));
  return date.toISOString().slice(0, 7);
}

function datePrefillForMonth(month, referenceDate) {
  const selectedMonth = safeMonth(month, referenceDate);
  const referenceDay = Number(safeDate(referenceDate).slice(-2));
  const lastDay = new Date(`${selectedMonth}-01T12:00:00Z`);
  lastDay.setUTCMonth(lastDay.getUTCMonth() + 1);
  lastDay.setUTCDate(0);
  const day = Math.min(referenceDay, lastDay.getUTCDate());
  return `${selectedMonth}-${String(day).padStart(2, "0")}`;
}

function dateInRange(value, start, end) {
  const date = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
  return date >= start && date <= end;
}

function idFor(prefix, collection) {
  const used = new Set(rows(collection).map((item) => String(item?.id || "")));
  for (let index = 1; index <= used.size + 1; index += 1) {
    const candidate = `${prefix}-${String(index).padStart(2, "0")}`;
    if (!used.has(candidate)) return candidate;
  }
  return `${prefix}-${String(used.size + 1).padStart(2, "0")}`;
}

function domainLabel(domain) {
  return DOMAIN_LABELS[domain] || "อื่น ๆ";
}

function goalPeriodType(goal) {
  if (["week", "month", "year"].includes(goal?.periodType)) return goal.periodType;
  const seededPeriod = { "goal-work": "month", "goal-health": "week", "goal-savings": "year" }[goal?.id];
  if (seededPeriod) return seededPeriod;
  if (goal?.domain === "health") return "week";
  if (goal?.domain === "finance") return "year";
  return "month";
}

function periodLabel(periodType, prefix = "ราย") {
  return `${prefix}${periodType === "week" ? "สัปดาห์" : periodType === "year" ? "ปี" : "เดือน"}`;
}

function percent(current, target) {
  const denominator = number(target);
  if (denominator <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((number(current) / denominator) * 100)));
}

function moneyText(amount, ctx, signed = false) {
  const value = number(amount);
  if (!signed) return ctx.money(value);
  if (value < 0) return `−${ctx.money(Math.abs(value))}`;
  return `+${ctx.money(value)}`;
}

function taskDate(task) {
  return safeDate(task?.dueDate, "");
}

function hasCheckOn(habit, date) {
  return rows(habit?.checks).includes(date);
}

function progressMarkup(current, target, unit, ctx) {
  const safeCurrent = number(current);
  const safeTarget = number(target);
  const width = percent(safeCurrent, safeTarget);
  const accessibleValue = Math.max(0, Math.min(Math.max(0, safeTarget), safeCurrent));
  return `<div class="lf-progress-copy"><strong>${ctx.esc(formatNumber(safeCurrent))} / ${ctx.esc(formatNumber(safeTarget))} ${ctx.esc(unit || "หน่วย")}</strong><span>${width}%</span></div><div class="lf-progress-track" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="${Math.max(0, safeTarget)}" aria-valuenow="${accessibleValue}"><span class="lf-progress-fill" style="width:${width}%"></span></div>`;
}

function goalCard(goal, ctx) {
  const period = goalPeriodType(goal);
  const due = goal.dueDate ? ctx.dateLabel(safeDate(goal.dueDate), "short") : "ไม่กำหนดวัน";
  return `<article class="card lf-card lf-goal-card">
    <button class="lf-goal-card-button" data-action="lf-goal-open" data-id="${ctx.esc(goal.id)}" aria-label="เปิดเป้าหมาย ${ctx.esc(goal.title)}">
      <span class="lf-meta-row"><span class="lf-goal-tags"><span class="lf-domain-pill">${ctx.esc(domainLabel(goal.domain))}</span><span class="lf-status-pill">${ctx.esc(periodLabel(period))}</span></span><span>${ctx.esc(due)}</span></span>
      <span class="lf-goal-title">${ctx.esc(goal.title)}</span>
    </button>${progressMarkup(goal.current, goal.target, goal.unit, ctx)}
  </article>`;
}

function renderGoals(ctx) {
  const { state } = ctx;
  const goals = rows(state.goals);
  const scope = ["all", "work", "life"].includes(state.goalScope) ? state.goalScope : "all";
  const visibleGoals = goals.filter((goal) => scope === "all" || (scope === "work" ? goal.domain === "work" : goal.domain !== "work"));
  const scopeOptions = [["all", "ทั้งหมด"], ["work", "งาน"], ["life", "ชีวิต"]];
  const periodGroups = ["week", "month", "year"].map((period) => ({
    period,
    goals: visibleGoals.filter((goal) => goalPeriodType(goal) === period),
  })).filter((group) => group.goals.length);
  const groupedGoals = periodGroups.length ? periodGroups.map((group) => `<section class="lf-goal-period-group" aria-labelledby="lf-period-${group.period}"><div class="lf-goal-period-head"><h2 id="lf-period-${group.period}">เป้าหมาย${ctx.esc(periodLabel(group.period))}</h2><span class="lf-muted">${group.goals.length} เป้าหมาย</span></div><div class="lf-grid-3">${group.goals.map((goal) => goalCard(goal, ctx)).join("")}</div></section>`).join("") : `<section class="card lf-card lf-empty"><strong>${goals.length ? "ไม่มีเป้าหมายในหมวดนี้" : "ยังไม่มีเป้าหมาย"}</strong><p class="lf-muted">${goals.length ? "เลือกหมวดอื่นเพื่อดูเป้าหมายที่บันทึกไว้" : "เพิ่มเป้าหมายเพื่อบันทึกตัวเลขเริ่มต้นและค่าที่ต้องการไปถึง"}</p></section>`;
  return `<div class="lf-route">
    ${ctx.header("เป้าหมาย", "ความคืบหน้าจากตัวเลขที่บันทึกไว้", `<button class="button primary" data-action="lf-create-goal">${ctx.icon("plus", 17)} เพิ่มเป้าหมาย</button>`)}
    <div class="lf-tab-row lf-goal-scope" role="group" aria-label="กรองเป้าหมายตามด้าน">${scopeOptions.map(([id, label]) => `<button class="lf-tab" type="button" aria-pressed="${scope === id}" data-action="lf-goal-scope" data-scope="${id}">${ctx.esc(label)}</button>`).join("")}</div>
    ${groupedGoals}
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">รายการที่เชื่อมโยง</p><h2>งานตามเป้าหมาย</h2></div></div>
      ${visibleGoals.length ? `<ul class="lf-list">${visibleGoals.map((goal) => {
        const linked = rows(state.tasks).filter((task) => task.goalId === goal.id);
        return `<li class="lf-list-row"><span class="lf-list-copy"><strong>${ctx.esc(goal.title)}</strong><span>${linked.length} งานที่ช่วยให้เป้าหมายนี้เดินหน้า</span></span><button class="button ghost lf-inline-button" data-action="lf-goal-open" data-id="${ctx.esc(goal.id)}">ดูรายละเอียด</button></li>`;
      }).join("")}</ul>` : `<p class="lf-muted">${goals.length ? "ไม่มีรายการงานในหมวดเป้าหมายที่เลือก" : "เพิ่มเป้าหมายเพื่อเริ่มเชื่อมงานที่เกี่ยวข้อง"}</p>`}
    </section>
  </div>`;
}

function renderGoalDetail(ctx) {
  const { state } = ctx;
  const goal = rows(state.goals).find((item) => item.id === state.goalId);
  if (!goal) return `<div class="lf-route">${ctx.header("รายละเอียดเป้าหมาย", "ไม่พบเป้าหมายที่เลือก")}
    <section class="card lf-card lf-empty"><p class="lf-muted">เลือกเป้าหมายจากรายการที่บันทึกไว้</p><button class="button ghost" data-action="navigate" data-route="goals">กลับไปยังเป้าหมาย</button></section></div>`;
  const linkedTasks = rows(state.tasks).filter((task) => task.goalId === goal.id);
  const linkedProjects = rows(state.projects).filter((project) => project.goalId === goal.id);
  const done = linkedTasks.filter((task) => task.status === "done").length;
  const open = linkedTasks.filter((task) => task.status !== "done").length;
  const due = goal.dueDate ? ctx.dateLabel(safeDate(goal.dueDate), "long") : "ยังไม่กำหนด";
  const period = goalPeriodType(goal);
  return `<div class="lf-route">
    ${ctx.header(goal.title, `${domainLabel(goal.domain)} · ${periodLabel(period)} · กำหนดไว้ ${due}`, `<button class="button primary" data-action="lf-edit-goal" data-id="${ctx.esc(goal.id)}">ปรับเป้าหมาย</button>`)}
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ค่าที่บันทึกไว้</p><h2>ความคืบหน้า</h2></div><span class="lf-domain-pill">${ctx.esc(domainLabel(goal.domain))}</span></div>
      ${progressMarkup(goal.current, goal.target, goal.unit, ctx)}
      <p class="lf-footnote">แสดงค่าปัจจุบัน ${ctx.esc(formatNumber(goal.current))} จากเป้าหมาย ${ctx.esc(formatNumber(goal.target))} ${ctx.esc(goal.unit || "หน่วย")}</p>
    </section>
    <div class="lf-grid-2">
      <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">งานที่เกี่ยวข้อง</p><h2>งานที่ช่วยให้เป้าหมายนี้เดินหน้า</h2></div><span class="lf-status-pill">${linkedTasks.length} งาน</span></div>
        ${linkedTasks.length ? `<ul class="lf-list">${linkedTasks.map((task) => `<li class="lf-list-row"><button class="lf-checkbox" data-action="task-toggle" data-id="${ctx.esc(task.id)}" aria-label="${task.status === "done" ? "ทำเครื่องหมายว่ายังไม่เสร็จ" : "ทำเครื่องหมายว่าเสร็จแล้ว"}: ${ctx.esc(task.title)}" aria-pressed="${task.status === "done"}">${task.status === "done" ? `<span class="lf-check-icon" aria-hidden="true">✓</span>` : ""}</button><span class="lf-list-copy"><strong>${ctx.esc(task.title)}</strong><span>${task.status === "done" ? "ทำเสร็จแล้ว" : "ยังไม่เสร็จ"} · ${ctx.esc(domainLabel(task.domain))}</span></span></li>`).join("")}</ul>` : `<p class="lf-muted">ยังไม่มีงานที่เชื่อมกับเป้าหมายนี้</p>`}
        <p class="lf-footnote">${done} เสร็จแล้ว · ${open} ยังไม่เสร็จ</p>
      </section>
      <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ทำงานไปในทิศทางเดียวกัน</p><h2>โครงการที่เกี่ยวข้อง</h2></div></div>
        ${linkedProjects.length ? `<ul class="lf-list">${linkedProjects.map((project) => `<li class="lf-list-row"><span class="lf-list-copy"><strong>${ctx.esc(project.title)}</strong><span>${ctx.esc(project.description || "ไม่มีคำอธิบายเพิ่มเติม")}</span></span></li>`).join("")}</ul>` : `<p class="lf-muted">ยังไม่มีโครงการที่เชื่อมกับเป้าหมายนี้</p>`}
      </section>
    </div>
    <div><button class="button ghost" data-action="navigate" data-route="goals">← กลับไปยังเป้าหมาย</button></div>
  </div>`;
}

function renderLife(ctx) {
  const { state } = ctx;
  const date = safeDate(state.date);
  const dates = weekDates(date);
  const habits = rows(state.habits);
  const todayDone = habits.filter((habit) => hasCheckOn(habit, date)).length;
  const weeklyChecks = habits.reduce((sum, habit) => sum + dates.filter((day) => hasCheckOn(habit, day)).length, 0);
  const weeklyPossible = habits.length * 7;
  return `<div class="lf-route">
    ${ctx.header("ชีวิตและกิจวัตร", `${ctx.dateLabel(date, "long")} · เช็กวันนี้และดูประวัติรายสัปดาห์`, `<button class="button primary" data-action="lf-create-habit">${ctx.icon("plus", 17)} เพิ่มกิจวัตร</button>`)}
    <section class="card lf-card" id="lf-habits-today"><div class="lf-card-head"><div><p class="lf-eyebrow">รายการหลักของวันนี้</p><h2>กิจวัตรวันนี้</h2></div><span class="lf-status-pill">${todayDone}/${habits.length} รายการ</span></div>
      ${habits.length ? `<ul class="lf-list">${habits.map((habit) => {
        const checked = hasCheckOn(habit, date);
        return `<li class="lf-list-row"><button class="lf-checkbox" data-action="habit-toggle" data-id="${ctx.esc(habit.id)}" aria-label="${checked ? "ยกเลิก" : "บันทึก"}กิจวัตร ${ctx.esc(habit.title)} วันที่ ${ctx.esc(ctx.dateLabel(date, "short"))}" aria-pressed="${checked}">${checked ? `<span class="lf-check-icon" aria-hidden="true">✓</span>` : ""}</button><span class="lf-list-copy"><strong>${ctx.esc(habit.title)}</strong><span>${checked ? "ทำแล้ววันนี้" : "ยังไม่ได้บันทึกวันนี้"}</span></span><span class="lf-status-pill">${checked ? "สำเร็จ" : "รอทำ"}</span><button class="button ghost lf-inline-button" data-action="lf-edit-habit" data-id="${ctx.esc(habit.id)}">แก้ไขชื่อ</button></li>`;
      }).join("")}</ul>` : `<div class="lf-empty"><strong>ยังไม่มีกิจวัตร</strong><p class="lf-muted">เมื่อมีกิจวัตร รายการสำหรับเช็กแต่ละวันจะแสดงที่นี่</p></div>`}
    </section>
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ประวัติจากวันที่เช็กจริง</p><h2>สัปดาห์นี้</h2></div><span class="lf-status-pill">${weeklyChecks}/${weeklyPossible} ครั้ง</span></div>
      ${habits.length ? `<div class="lf-week-scroll"><table class="lf-week-table"><thead><tr><th scope="col">กิจวัตร</th>${dates.map((day) => `<th scope="col"><span>${ctx.esc(ctx.dateLabel(day, "short"))}</span>${day === date ? `<span class="lf-footnote">วันนี้</span>` : ""}</th>`).join("")}</tr></thead><tbody>${habits.map((habit) => { const habitCount = dates.filter((day) => hasCheckOn(habit, day)).length; return `<tr><th scope="row"><span>${ctx.esc(habit.title)}</span><span class="lf-footnote">${habitCount}/7 วัน</span></th>${dates.map((day) => { const checked = hasCheckOn(habit, day); return `<td><span class="lf-week-dot ${checked ? "is-checked" : ""}" aria-label="${ctx.esc(habit.title)} ${ctx.esc(ctx.dateLabel(day, "short"))}: ${checked ? "ทำแล้ว" : "ยังไม่ได้ทำ"}">${checked ? "✓" : "·"}</span></td>`; }).join("")}</tr>`; }).join("")}</tbody></table></div><p class="lf-footnote">บันทึกแล้ว ${weeklyChecks} จาก ${weeklyPossible} ครั้งที่เป็นไปได้ในสัปดาห์นี้</p>` : `<p class="lf-muted">ยังไม่มีประวัติให้แสดง</p>`}
    </section>
  </div>`;
}

function financeTotals(transactions, month) {
  const monthTransactions = rows(transactions).filter((transaction) => transaction.date?.slice(0, 7) === month && ["income", "expense"].includes(transaction.type));
  const income = monthTransactions.reduce((sum, transaction) => sum + (transaction.type === "income" ? Math.max(0, number(transaction.amount)) : 0), 0);
  const expenses = monthTransactions.reduce((sum, transaction) => sum + (transaction.type === "expense" ? Math.max(0, number(transaction.amount)) : 0), 0);
  return { transactions: monthTransactions, income, expenses, balance: income - expenses };
}

function budgetForMonth(state, month) {
  const budgets = state.budgets && typeof state.budgets === "object" && !Array.isArray(state.budgets) ? state.budgets : {};
  if (Object.prototype.hasOwnProperty.call(budgets, month)) {
    const amount = Number(budgets[month]);
    return Number.isFinite(amount) && amount >= 0 ? amount : null;
  }
  if (month === "2026-10") {
    const legacyBudget = Number(state.budget);
    return Number.isFinite(legacyBudget) && legacyBudget >= 0 ? legacyBudget : null;
  }
  return null;
}

function transactionTable(transactions, ctx, emptyCopy = "ยังไม่มีรายการในเดือนนี้") {
  if (!transactions.length) return `<div class="lf-empty"><strong>${ctx.esc(emptyCopy)}</strong><p class="lf-muted">เพิ่มรายรับหรือรายจ่ายเพื่อเริ่มบันทึกข้อมูล</p></div>`;
  const ordered = [...transactions].sort((left, right) => String(right.date).localeCompare(String(left.date)) || String(left.id).localeCompare(String(right.id)));
  return `<div class="lf-table-scroll"><table class="lf-data-table"><thead><tr><th scope="col">รายการ</th><th scope="col">วันที่</th><th scope="col">ประเภท</th><th scope="col">หมวดหมู่</th><th scope="col">จำนวน</th></tr></thead><tbody>${ordered.map((transaction) => `<tr><td>${ctx.esc(transaction.title)}</td><td>${ctx.esc(ctx.dateLabel(safeDate(transaction.date), "short"))}</td><td>${transaction.type === "income" ? "รายรับ" : "รายจ่าย"}</td><td>${ctx.esc(transaction.category || "ไม่ระบุ")}</td><td class="${transaction.type === "income" ? "lf-positive" : "lf-negative"}">${transaction.type === "income" ? "+" : "−"}${ctx.esc(ctx.money(Math.max(0, number(transaction.amount))))}</td></tr>`).join("")}</tbody></table></div>`;
}

function renderBills(bills, date, ctx) {
  const unpaid = rows(bills).filter((bill) => !bill.paid).sort((left, right) => String(left.dueDate).localeCompare(String(right.dueDate)));
  return `<section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ตรวจสอบก่อนทำเครื่องหมายชำระ</p><h2>บิลที่ต้องดูแล</h2></div><span class="lf-status-pill">${unpaid.length} รายการ</span></div>
    ${unpaid.length ? `<ul class="lf-bill-list">${unpaid.map((bill) => {
      const dueDate = safeDate(bill.dueDate);
      const overdue = dueDate < date;
      return `<li class="lf-bill-row"><span class="lf-list-copy"><span class="lf-bill-copy"><strong>${ctx.esc(bill.title)}</strong><span class="${overdue ? "lf-attention" : ""}">${overdue ? "เลยกำหนด" : "ครบกำหนด"} ${ctx.esc(ctx.dateLabel(dueDate, "short"))}</span></span></span><strong>${ctx.esc(ctx.money(number(bill.amount)))}</strong><button class="button ghost lf-inline-button" data-action="lf-pay-bill" data-id="${ctx.esc(bill.id)}">ยืนยันชำระ</button></li>`;
    }).join("")}</ul>` : `<p class="lf-muted">ไม่มีบิลที่รอชำระ</p>`}
  </section>`;
}

function renderFinance(ctx) {
  const { state } = ctx;
  const month = safeMonth(state.financeMonth, state.date);
  const totals = financeTotals(state.transactions, month);
  const monthLabel = ctx.dateLabel(`${month}-01`, "month");
  const budget = budgetForMonth(state, month);
  const remaining = budget === null ? null : budget - totals.expenses;
  const width = budget === null ? 0 : percent(totals.expenses, budget);
  const bills = rows(state.bills).filter((bill) => String(bill.dueDate || "").slice(0, 7) === month);
  const tab = state.financeTab === "transactions" ? "transactions" : "overview";
  const tabs = `<div class="lf-tab-row" role="tablist" aria-label="มุมมองการเงิน"><button class="lf-tab" role="tab" aria-selected="${tab === "overview"}" data-action="lf-finance-tab" data-tab="overview">ภาพรวม</button><button class="lf-tab" role="tab" aria-selected="${tab === "transactions"}" data-action="lf-finance-tab" data-tab="transactions">รายการทั้งหมด</button></div>`;
  const summary = `<div class="lf-finance-summary">
    <div class="lf-metric"><span class="lf-metric-label">รายรับเดือนที่เลือก</span><strong class="lf-metric-value">${ctx.esc(ctx.money(totals.income))}</strong><span class="lf-metric-detail">จาก ${totals.transactions.filter((item) => item.type === "income").length} รายการ</span></div>
    <div class="lf-metric"><span class="lf-metric-label">รายจ่ายเดือนที่เลือก</span><strong class="lf-metric-value">${ctx.esc(ctx.money(totals.expenses))}</strong><span class="lf-metric-detail">จาก ${totals.transactions.filter((item) => item.type === "expense").length} รายการ</span></div>
    <div class="lf-metric"><span class="lf-metric-label">ส่วนต่างเดือนที่เลือก</span><strong class="lf-metric-value ${totals.balance < 0 ? "lf-negative" : "lf-positive"}">${ctx.esc(moneyText(totals.balance, ctx, true))}</strong><span class="lf-metric-detail">รายรับลบรายจ่าย</span></div>
    <div class="lf-metric"><span class="lf-metric-label">งบประมาณเดือนที่เลือก</span><strong class="lf-metric-value">${budget === null ? "ยังไม่ตั้งงบ" : ctx.esc(ctx.money(budget))}</strong><span class="lf-metric-detail">${remaining === null ? `รายจ่าย ${ctx.esc(ctx.money(totals.expenses))}` : remaining >= 0 ? `เหลือ ${ctx.esc(ctx.money(remaining))}` : `เกิน ${ctx.esc(ctx.money(Math.abs(remaining)))}`}</span></div>
  </div>`;
  const budgetCard = `<section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">เทียบรายการรายจ่ายกับงบที่ตั้งไว้</p><h2>งบประมาณเดือนที่เลือก</h2></div><span class="lf-status-pill">${budget === null ? "ยังไม่ตั้งงบ" : `${width}%`}</span></div>
    ${budget === null ? `<div class="lf-callout"><strong>ยังไม่ตั้งงบสำหรับเดือนนี้</strong><p class="lf-muted">มีรายจ่ายที่บันทึกไว้ ${ctx.esc(ctx.money(totals.expenses))}</p></div>` : `<div class="lf-progress-copy"><strong>ใช้ไป ${ctx.esc(ctx.money(totals.expenses))}</strong><span>งบ ${ctx.esc(ctx.money(budget))}</span></div><div class="lf-progress-track" role="progressbar" aria-label="สัดส่วนรายจ่ายเทียบงบประมาณ" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${width}"><span class="lf-progress-fill" style="width:${width}%"></span></div>`}
    <details class="lf-disclosure" style="margin-top:16px"><summary>${budget === null ? "ตั้งงบประมาณรายเดือน" : "ปรับงบประมาณรายเดือน"}</summary><form id="lf-budget-form" style="margin-top:14px"><label class="lf-field"><span>งบรายจ่ายต่อเดือน (บาท)</span><input name="budget" type="number" min="0" step="0.01" value="${budget === null ? "" : ctx.esc(String(budget))}" required /></label><button class="button ghost" type="button" data-action="lf-save-budget">บันทึกงบประมาณ</button></form></details>
    <p class="lf-footnote">สรุปจากรายการที่บันทึกไว้ในเดือนที่เลือก</p>
  </section>`;
  return `<div class="lf-route">
    ${ctx.header("การเงิน", "ดูรายรับ รายจ่าย งบประมาณ และบิลจากรายการที่บันทึกไว้", `<button class="button primary" data-action="lf-create-transaction">${ctx.icon("plus", 17)} เพิ่มรายการ</button>`)}
    <div class="lf-month-control" aria-label="เลือกเดือน"><button class="lf-icon-button" data-action="lf-finance-month" data-delta="-1" aria-label="เดือนก่อน">‹</button><strong>${ctx.esc(monthLabel)}</strong><button class="lf-icon-button" data-action="lf-finance-month" data-delta="1" aria-label="เดือนถัดไป">›</button></div>
    ${summary}
    ${tabs}
    ${tab === "overview" ? `<div class="lf-grid-2">${budgetCard}${renderBills(bills, safeDate(state.date), ctx)}</div><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ข้อมูลของเดือนที่เลือก</p><h2>รายการล่าสุด</h2></div><button class="button ghost" data-action="lf-finance-tab" data-tab="transactions">ดูรายการทั้งหมด</button></div>${transactionTable(totals.transactions.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 5), ctx)}</section>` : `<div class="lf-grid-2"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">เพิ่มรายรับหรือรายจ่าย</p><h2>บันทึกรายการ</h2></div><button class="button ghost" data-action="lf-create-transaction">เพิ่มรายการ</button></div>${transactionTable(totals.transactions, ctx)}</section>${renderBills(bills, safeDate(state.date), ctx)}</div>`}
    <p class="lf-footnote">ข้อมูลตัวอย่างในเครื่อง · ไม่ได้เชื่อมบัญชีธนาคารหรือชำระเงินจริง</p>
  </div>`;
}

function taskWeekStats(state, date) {
  const dates = weekDates(date);
  const start = dates[0];
  const end = dates[6];
  const tasks = rows(state.tasks).filter((task) => dateInRange(taskDate(task), start, end));
  const done = tasks.filter((task) => task.status === "done").length;
  const byDay = dates.map((day) => ({ day, tasks: tasks.filter((task) => taskDate(task) === day) }));
  return { dates, start, end, tasks, done, open: tasks.length - done, byDay };
}

function chartMarkup(columns, getValues, ctx, accessibleLabel) {
  const values = columns.map((column) => getValues(column));
  const max = Math.max(1, ...values.map((entry) => number(entry.total ?? entry.value)));
  return `<div class="lf-chart" role="img" aria-label="${ctx.esc(accessibleLabel)}">${columns.map((column, index) => {
    const entry = values[index];
    const total = number(entry.total ?? entry.value);
    const height = total === 0 ? 2 : Math.max(5, Math.round((total / max) * 110));
    const first = number(entry.first);
    const second = number(entry.second);
    const firstHeight = total > 0 ? Math.round((first / max) * 110) : 2;
    const secondHeight = total > 0 ? Math.max(0, height - firstHeight) : 0;
    return `<div class="lf-chart-col"><div class="lf-chart-track"><span class="lf-chart-bar" style="height:${Math.min(110, Math.max(2, firstHeight))}px"></span>${second > 0 ? `<span class="lf-chart-bar secondary" style="height:${Math.min(110, Math.max(2, secondHeight))}px"></span>` : ""}</div><span class="lf-chart-value">${ctx.esc(String(total))}</span><span>${ctx.esc(ctx.dateLabel(column.day || column, "short"))}</span></div>`;
  }).join("")}</div>`;
}

function insightTabPanel(tab, ctx) {
  const { state } = ctx;
  const date = safeDate(state.date);
  const taskStats = taskWeekStats(state, date);
  const habits = rows(state.habits);
  const dates = weekDates(date);
  const month = safeMonth(state.financeMonth, date);
  const totals = financeTotals(state.transactions, month);
  if (tab === "productivity") {
    return `<div class="lf-tab-panel"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">งานที่มีกำหนดส่งจริงในสัปดาห์นี้</p><h2>สถานะปัจจุบันของงาน</h2></div><span class="lf-status-pill">${taskStats.done}/${taskStats.tasks.length} เสร็จแล้ว</span></div><div class="lf-review-metrics"><div class="lf-review-stat"><strong>${taskStats.tasks.length}</strong><span>งานที่มีกำหนดส่งในช่วงนี้</span></div><div class="lf-review-stat"><strong>${taskStats.done}</strong><span>งานที่มีกำหนดส่งและเสร็จแล้ว</span></div><div class="lf-review-stat"><strong>${taskStats.open}</strong><span>งานที่มีกำหนดส่งและยังเปิดอยู่</span></div></div>${chartMarkup(taskStats.byDay, (entry) => ({ total: entry.tasks.length, first: entry.tasks.filter((task) => task.status === "done").length, second: entry.tasks.filter((task) => task.status !== "done").length }), ctx, `จำนวนงานตามวันกำหนดส่งจริง ${ctx.dateLabel(taskStats.start, "short")} ถึง ${ctx.dateLabel(taskStats.end, "short")} สถานะตามข้อมูลปัจจุบัน`)}<p class="lf-footnote">นับเฉพาะงานที่มีวันกำหนดส่งจริง งานที่มีเพียงวันที่วางแผนไว้จะไม่รวมในสรุปนี้ สถานะเป็นค่าปัจจุบันและไม่มีวันเวลาที่ทำเสร็จแยกอยู่ในข้อมูล</p></section></div>`;
  }
  if (tab === "time") {
    const blocks = rows(state.blocks).filter((block) => dateInRange(block.date, taskStats.start, taskStats.end));
    const minutes = blocks.reduce((sum, block) => sum + Math.max(0, number(block.duration)), 0);
    return `<div class="lf-tab-panel"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">เวลาจากช่วงงานที่จัดไว้</p><h2>เวลาที่จัดไว้ในสัปดาห์นี้</h2></div><span class="lf-status-pill">${Math.floor(minutes / 60)} ชม. ${minutes % 60} นาที</span></div><div class="lf-review-metrics"><div class="lf-review-stat"><strong>${blocks.length}</strong><span>ช่วงเวลาที่จัดไว้</span></div><div class="lf-review-stat"><strong>${minutes}</strong><span>นาทีตามช่วงเวลาที่บันทึก</span></div><div class="lf-review-stat"><strong>${rows(state.events).filter((event) => dateInRange(event.date, taskStats.start, taskStats.end)).length}</strong><span>กิจกรรมในปฏิทิน</span></div></div>${chartMarkup(dates.map((day) => ({ day })), (entry) => ({ total: blocks.filter((block) => block.date === entry.day).reduce((sum, block) => sum + Math.max(0, number(block.duration)), 0) }), ctx, `นาทีที่จัดไว้ตามวัน ${ctx.dateLabel(taskStats.start, "short")} ถึง ${ctx.dateLabel(taskStats.end, "short")}`)}<p class="lf-footnote">ตัวเลขนี้มาจากช่วงเวลาที่จัดไว้ ไม่ใช่เวลาทำงานจริง</p></section></div>`;
  }
  if (tab === "finance") {
    return `<div class="lf-tab-panel"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">${ctx.esc(ctx.dateLabel(`${month}-01`, "month"))}</p><h2>รายการการเงินที่บันทึกไว้</h2></div><button class="button ghost" data-action="navigate" data-route="finance">เปิดการเงิน</button></div><div class="lf-review-metrics"><div class="lf-review-stat"><strong>${ctx.esc(ctx.money(totals.income))}</strong><span>รายรับ ${totals.transactions.filter((item) => item.type === "income").length} รายการ</span></div><div class="lf-review-stat"><strong>${ctx.esc(ctx.money(totals.expenses))}</strong><span>รายจ่าย ${totals.transactions.filter((item) => item.type === "expense").length} รายการ</span></div><div class="lf-review-stat"><strong>${ctx.esc(moneyText(totals.balance, ctx, true))}</strong><span>รายรับลบรายจ่าย</span></div></div><p class="lf-footnote">ยอดรวมเฉพาะรายการในข้อมูลตัวอย่างของเดือนนี้</p></section></div>`;
  }
  if (tab === "goals") {
    const goals = rows(state.goals);
    return `<div class="lf-tab-panel">${goals.length ? `<div class="lf-grid-2">${goals.map((goal) => goalCard(goal, ctx)).join("")}</div>` : `<section class="card lf-card lf-empty"><strong>ยังไม่มีเป้าหมาย</strong><p class="lf-muted">ไม่มีตัวเลขความคืบหน้าให้สรุปในขณะนี้</p><button class="button ghost" data-action="navigate" data-route="goals">เปิดเป้าหมาย</button></section>`}</div>`;
  }
  if (tab === "routine") {
    const count = habits.reduce((sum, habit) => sum + dates.filter((day) => hasCheckOn(habit, day)).length, 0);
    const possible = habits.length * 7;
    return `<div class="lf-tab-panel"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">บันทึกเช็กจริง</p><h2>กิจวัตรสัปดาห์นี้</h2></div><span class="lf-status-pill">${count}/${possible} ครั้ง</span></div>${habits.length ? `<div class="lf-week-scroll"><table class="lf-week-table"><thead><tr><th scope="col">กิจวัตร</th>${dates.map((day) => `<th scope="col">${ctx.esc(ctx.dateLabel(day, "short"))}</th>`).join("")}</tr></thead><tbody>${habits.map((habit) => { const habitCount = dates.filter((day) => hasCheckOn(habit, day)).length; return `<tr><th scope="row"><span>${ctx.esc(habit.title)}</span><span class="lf-footnote">${habitCount}/7 วัน</span></th>${dates.map((day) => { const checked = hasCheckOn(habit, day); return `<td><span class="lf-week-dot ${checked ? "is-checked" : ""}" aria-label="${checked ? "บันทึกแล้ว" : "ไม่มีบันทึก"}">${checked ? "✓" : "·"}</span></td>`; }).join("")}</tr>`; }).join("")}</tbody></table></div><p class="lf-footnote">แสดง ${count} จาก ${possible} ครั้งที่เป็นไปได้สำหรับ ${habits.length} กิจวัตร</p>` : `<p class="lf-muted">ยังไม่มีบันทึกกิจวัตร</p>`}</section></div>`;
  }
  if (tab === "lifeBalance") {
    const domains = [...new Set(rows(state.tasks).map((task) => task.domain || "other"))];
    return `<div class="lf-tab-panel"><section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">จำนวนงานตามหมวดที่บันทึก</p><h2>งานแยกตามด้านชีวิต</h2></div><span class="lf-status-pill">${rows(state.tasks).length} งาน</span></div>${domains.length ? `<ul class="lf-list">${domains.map((domain) => { const matched = rows(state.tasks).filter((task) => (task.domain || "other") === domain); const done = matched.filter((task) => task.status === "done").length; return `<li class="lf-list-row"><span class="lf-list-copy"><strong>${ctx.esc(domainLabel(domain))}</strong><span>${done} เสร็จแล้ว · ${matched.length - done} ยังเปิดอยู่</span></span><span class="lf-status-pill">${matched.length} งาน</span></li>`; }).join("")}</ul>` : `<p class="lf-muted">ยังไม่มีงานให้จัดกลุ่ม</p>`}<p class="lf-footnote">เป็นจำนวนรายการตามหมวดที่ผู้ใช้เลือก ไม่มีคะแนนสมดุลชีวิตหรือการประเมินคุณภาพชีวิต</p></section></div>`;
  }
  const habitCount = habits.reduce((sum, habit) => sum + dates.filter((day) => hasCheckOn(habit, day)).length, 0);
  const habitPossible = habits.length * 7;
  return `<div class="lf-tab-panel"><div class="lf-review-metrics"><div class="lf-review-stat"><strong>${taskStats.done}/${taskStats.tasks.length}</strong><span>งานที่มีกำหนดส่งจริงในสัปดาห์ที่เลือกและเสร็จแล้ว</span></div><div class="lf-review-stat"><strong>${habitCount}/${habitPossible}</strong><span>ครั้งที่เช็กกิจวัตรในสัปดาห์นี้</span></div><div class="lf-review-stat"><strong>${taskStats.open}</strong><span>งานที่มีกำหนดส่งจริงในสัปดาห์ที่เลือกและยังเปิดอยู่</span></div></div>
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ข้อมูลที่เปลี่ยนตามการบันทึก</p><h2>สถานะจากสัปดาห์นี้</h2></div></div>${chartMarkup(taskStats.byDay, (entry) => ({ total: entry.tasks.length, first: entry.tasks.filter((task) => task.status === "done").length, second: entry.tasks.filter((task) => task.status !== "done").length }), ctx, `งานที่มีกำหนดส่งจริงรวม ${taskStats.tasks.length} งานในสัปดาห์ที่เลือก`)}<p class="lf-footnote">นับเฉพาะงานที่มีวันกำหนดส่งจริง งานที่มีเพียงวันที่วางแผนไว้จะไม่รวมในสรุปนี้ สถานะเป็นค่าปัจจุบันและไม่มีวันเวลาที่ทำเสร็จแยกอยู่ในข้อมูล</p></section>
  </div>`;
}

function renderInsights(ctx) {
  const { state } = ctx;
  const tab = INSIGHT_TABS.some(([id]) => id === state.insightTab) ? state.insightTab : "overview";
  return `<div class="lf-route">
    ${ctx.header("ข้อมูลเชิงลึก", "สรุปจากงาน ช่วงเวลาที่จัดไว้ รายการการเงิน และประวัติกิจวัตร", `<button class="button primary" data-action="navigate" data-route="reviews">ทบทวนสัปดาห์</button>`)}
    <div class="lf-tab-row" role="tablist" aria-label="หัวข้อข้อมูลเชิงลึก">${INSIGHT_TABS.map(([id, label]) => `<button class="lf-tab" role="tab" aria-selected="${tab === id}" data-action="lf-insight-tab" data-tab="${ctx.esc(id)}">${ctx.esc(label)}</button>`).join("")}</div>
    ${insightTabPanel(tab, ctx)}
  </div>`;
}

function reviewWeek(state) {
  const requested = safeDate(state.reviewWeek || state.date);
  return startOfWeek(requested);
}

function renderReviews(ctx) {
  const { state } = ctx;
  const start = reviewWeek(state);
  const dates = weekDates(start);
  const end = dates[6];
  const tasks = rows(state.tasks).filter((task) => dateInRange(taskDate(task), start, end));
  const done = tasks.filter((task) => task.status === "done").length;
  const open = tasks.length - done;
  const habits = rows(state.habits);
  const checkedHabits = habits.reduce((sum, habit) => sum + dates.filter((day) => hasCheckOn(habit, day)).length, 0);
  const habitPossible = habits.length * 7;
  const blocks = rows(state.blocks).filter((block) => dateInRange(block.date, start, end));
  const plannedMinutes = blocks.reduce((sum, block) => sum + Math.max(0, number(block.duration)), 0);
  const noteMap = state.reviewNotesByWeek && typeof state.reviewNotesByWeek === "object" ? state.reviewNotesByWeek : {};
  const reviewNote = Object.prototype.hasOwnProperty.call(noteMap, start) ? noteMap[start] : (state.reviewWeek ? "" : state.reviewNote || "");
  const weekLabel = `${ctx.dateLabel(start, "short")} – ${ctx.dateLabel(end, "short")}`;
  return `<div class="lf-route">
    ${ctx.header("ทบทวนประจำสัปดาห์", "ดูสถานะงานและสิ่งที่บันทึกไว้ แล้วเขียนโน้ตทบทวน", `<button class="button primary" data-action="lf-save-review">บันทึกโน้ต</button>`)}
    <section class="card lf-card"><div class="lf-review-nav"><button class="lf-icon-button" data-action="lf-review-week" data-delta="-7" aria-label="สัปดาห์ก่อน">‹</button><strong>${ctx.esc(weekLabel)}</strong><button class="lf-icon-button" data-action="lf-review-week" data-delta="7" aria-label="สัปดาห์ถัดไป">›</button></div>
      <div class="lf-review-metrics" style="margin-top:16px"><div class="lf-review-stat"><strong>${done}/${tasks.length}</strong><span>งานที่มีกำหนดส่งจริงในสัปดาห์นี้และเสร็จแล้ว</span></div><div class="lf-review-stat"><strong>${checkedHabits}/${habitPossible}</strong><span>ครั้งที่เช็กกิจวัตร</span></div><div class="lf-review-stat"><strong>${Math.floor(plannedMinutes / 60)} ชม. ${plannedMinutes % 60} นาที</strong><span>เวลาที่จัดไว้ใน ${blocks.length} ช่วง</span></div></div>
      <p class="lf-footnote">${open} งานที่มีกำหนดส่งจริงยังเปิดอยู่ · ไม่นับงานที่มีเพียงวันที่วางแผนไว้ · สรุปตามสถานะและช่วงเวลาที่บันทึกไว้</p>
    </section>
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">บันทึกผูกกับสัปดาห์ที่เลือก</p><h2>โน้ตทบทวน</h2></div></div>
      <form id="lf-review-form"><label class="lf-field"><span>สิ่งที่อยากจำจากสัปดาห์นี้</span><textarea name="reviewNote" maxlength="2000" placeholder="เขียนโน้ตส่วนตัวสำหรับทบทวนภายหลัง">${ctx.esc(reviewNote || "")}</textarea></label></form>
      <p class="lf-pref-note">โน้ตจะถูกบันทึกในข้อมูลตัวอย่างหลังจากยืนยันการบันทึกเท่านั้น</p>
    </section>
  </div>`;
}

function renderMore(ctx) {
  const links = [
    ["goals", "เป้าหมาย", "ความคืบหน้าและงานที่เชื่อม", "target"],
    ["life", "ชีวิตและกิจวัตร", "เช็กรายวันและดูประวัติสัปดาห์", "sparkle"],
    ["finance", "การเงิน", "รายการ งบประมาณ และบิล", "wallet"],
    ["insights", "ข้อมูลเชิงลึก", "ตัวเลขจากรายการที่บันทึก", "chart"],
    ["reviews", "ทบทวนประจำสัปดาห์", "สรุปสถานะและบันทึกโน้ต", "note"],
    ["settings", "ตั้งค่าโปรไฟล์", "ชื่อและรูปแบบการทำงานในตัวอย่าง", "settings"],
  ];
  return `<div class="lf-route">
    ${ctx.header("เพิ่มเติม", "ทางลัดไปยังส่วนต่าง ๆ ของตัวอย่างระบบจัดการชีวิต", `<button class="button primary" data-action="lf-preview-gallery">ดูสถานะตัวอย่าง</button>`)}
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">เส้นทางในตัวอย่าง</p><h2>เปิดหน้าที่ต้องการ</h2></div></div><div class="lf-link-grid">${links.map(([route, title, description, icon]) => `<button class="lf-link-card" data-action="navigate" data-route="${route}"><span class="lf-link-icon">${ctx.icon(icon, 18)}</span><span class="lf-link-copy"><strong>${ctx.esc(title)}</strong><span>${ctx.esc(description)}</span></span><span aria-hidden="true">→</span></button>`).join("")}</div></section>
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ตัวอย่างสำหรับตรวจรูปแบบหน้าจอ</p><h2>สถานะของข้อมูล</h2></div></div><p class="lf-muted">ดูหน้าว่าง กำลังโหลด ข้อผิดพลาด และออฟไลน์ในหน้าต่างตัวอย่าง สถานะเหล่านี้เป็นคำอธิบายสำหรับการออกแบบ และไม่มีการเรียกบริการภายนอก</p><button class="button ghost" data-action="lf-preview-gallery">เปิดแกลเลอรีสถานะ</button></section>
  </div>`;
}

function renderSettings(ctx) {
  const profile = ctx.state.profile && typeof ctx.state.profile === "object" ? ctx.state.profile : {};
  const name = String(profile.name || "");
  const mode = String(profile.mode || "professional");
  const currentModeOption = ["professional", "personal", "seller"].includes(mode) ? "" : `<option value="${ctx.esc(mode)}" selected>ค่าปัจจุบัน: ${ctx.esc(mode)}</option>`;
  return `<div class="lf-route">
    ${ctx.header("ตั้งค่า", "แก้ไขชื่อและรูปแบบการทำงานของโปรไฟล์ตัวอย่าง", `<button class="button primary" data-action="lf-save-profile">บันทึกการตั้งค่า</button>`)}
    <section class="card lf-card"><div class="lf-card-head"><div><p class="lf-eyebrow">ค่าที่บันทึกในตัวอย่างนี้</p><h2>โปรไฟล์</h2></div></div>
      <form id="lf-profile-form">
        <label class="lf-field"><span>ชื่อที่แสดง</span><input type="text" name="name" maxlength="80" autocomplete="name" value="${ctx.esc(name)}" required /></label>
        <label class="lf-field"><span>รูปแบบการทำงาน</span><select name="mode" required>${currentModeOption}<option value="professional" ${mode === "professional" ? "selected" : ""}>เน้นงานอาชีพ</option><option value="personal" ${mode === "personal" ? "selected" : ""}>เน้นชีวิตส่วนตัว</option><option value="seller" ${mode === "seller" ? "selected" : ""}>ผู้ขาย</option></select></label>
      </form>
      <p class="lf-pref-note">การบันทึกจะเปลี่ยนเฉพาะค่าตัวอย่างในเครื่อง ไม่แก้ไขบัญชีหรือข้อมูลเข้าสู่ระบบ</p>
    </section>
  </div>`;
}

function renderPage(route, ctx) {
  if (route === "goals") return renderGoals(ctx);
  if (route === "goal-detail") return renderGoalDetail(ctx);
  if (route === "life") return renderLife(ctx);
  if (route === "finance") return renderFinance(ctx);
  if (route === "insights") return renderInsights(ctx);
  if (route === "reviews") return renderReviews(ctx);
  if (route === "more") return renderMore(ctx);
  if (route === "settings") return renderSettings(ctx);
  return null;
}

export function renderLifeFinance(route, ctx) {
  const page = renderPage(route, ctx);
  return page ? `${STYLE}${page}` : null;
}

function formFor(element, id) {
  return element?.form || element?.closest?.("form") || (id ? document.getElementById(id) : null);
}

function fieldData(element, id) {
  const form = formFor(element, id);
  return form ? new FormData(form) : null;
}

function validateISODate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && safeDate(value, "") === value;
}

function confirmGoal(ctx, goal, isNew) {
  const dueDate = goal.dueDate ? ctx.dateLabel(goal.dueDate, "short") : "ไม่กำหนดวันที่";
  const summary = `${goal.title} · ${formatNumber(goal.current)} / ${formatNumber(goal.target)} ${goal.unit} · ${domainLabel(goal.domain)} · ${periodLabel(goal.periodType)} · วันที่ตั้งใจไว้ ${dueDate}`;
  ctx.confirm({
    title: isNew ? "ยืนยันการเพิ่มเป้าหมาย" : "ยืนยันการแก้ไขเป้าหมาย",
    body: `บันทึกข้อมูลเป้าหมายนี้ในตัวอย่างหรือไม่: ${ctx.esc(summary)}`,
    onConfirm: () => {
      ctx.update((state) => {
        if (isNew) state.goals.push(goal);
        else {
          const existing = rows(state.goals).find((item) => item.id === goal.id);
          if (existing) Object.assign(existing, goal);
        }
        state.goalId = goal.id;
      });
      ctx.notify("บันทึกเป้าหมายในตัวอย่างแล้ว");
    },
  });
}

function openGoalForm(ctx, existingGoal = null) {
  const state = ctx.state;
  const goal = existingGoal || { title: "", domain: "work", current: 0, target: 1, unit: "ครั้ง", dueDate: "", periodType: "month" };
  const domains = Object.entries(DOMAIN_LABELS).map(([key, label]) => `<option value="${key}" ${goal.domain === key ? "selected" : ""}>${ctx.esc(label)}</option>`).join("");
  const period = goalPeriodType(goal);
  const periods = ["week", "month", "year"].map((key) => `<option value="${key}" ${period === key ? "selected" : ""}>${ctx.esc(periodLabel(key))}</option>`).join("");
  ctx.openDialog({
    title: existingGoal ? "ปรับเป้าหมาย" : "เพิ่มเป้าหมาย",
    submitLabel: existingGoal ? "ตรวจสอบการแก้ไข" : "ตรวจสอบเป้าหมาย",
    body: `<label class="lf-field"><span>ชื่อเป้าหมาย</span><input name="title" maxlength="140" value="${ctx.esc(goal.title)}" required /></label>
      <div class="lf-form-row"><label class="lf-field"><span>ด้านชีวิต</span><select name="domain">${domains}</select></label><label class="lf-field"><span>ช่วงเวลา</span><select name="periodType">${periods}</select></label></div>
      <label class="lf-field"><span>หน่วย</span><input name="unit" maxlength="30" value="${ctx.esc(goal.unit || "ครั้ง")}" required /></label>
      <div class="lf-form-row"><label class="lf-field"><span>ค่าปัจจุบัน</span><input name="current" type="number" min="0" step="any" value="${ctx.esc(String(number(goal.current)))}" required /></label><label class="lf-field"><span>ค่าเป้าหมาย</span><input name="target" type="number" min="0.01" step="any" value="${ctx.esc(String(number(goal.target)))}" required /></label></div>
      <label class="lf-field"><span>วันที่ตั้งใจไว้ (ไม่บังคับ)</span><input name="dueDate" type="date" value="${ctx.esc(goal.dueDate || "")}" /></label>`,
    onSubmit: (formData) => {
      const title = String(formData.get("title") || "").trim();
      const domain = String(formData.get("domain") || "");
      const periodType = String(formData.get("periodType") || "");
      const unit = String(formData.get("unit") || "").trim();
      const current = Number(formData.get("current"));
      const target = Number(formData.get("target"));
      const dueDateValue = String(formData.get("dueDate") || "");
      if (!title || !unit || !Object.hasOwn(DOMAIN_LABELS, domain) || !["week", "month", "year"].includes(periodType) || !Number.isFinite(current) || current < 0 || !Number.isFinite(target) || target <= 0 || (dueDateValue && !validateISODate(dueDateValue))) {
        ctx.notify("ตรวจชื่อ ด้านชีวิต ช่วงเวลา หน่วย ค่าปัจจุบัน ค่าเป้าหมาย และวันที่อีกครั้ง");
        return false;
      }
      const nextGoal = {
        id: existingGoal?.id || idFor("goal", state.goals),
        title,
        domain,
        periodType,
        current,
        target,
        unit,
        dueDate: dueDateValue || undefined,
      };
      confirmGoal(ctx, nextGoal, !existingGoal);
      return true;
    },
  });
}

function openHabitForm(ctx, existingHabit = null) {
  const currentTitle = String(existingHabit?.title || "");
  ctx.openDialog({
    title: existingHabit ? "แก้ไขชื่อกิจวัตร" : "เพิ่มกิจวัตร",
    submitLabel: existingHabit ? "ตรวจสอบการแก้ไข" : "ตรวจสอบกิจวัตร",
    body: `<label class="lf-field"><span>ชื่อกิจวัตร</span><input name="title" maxlength="100" value="${ctx.esc(currentTitle)}" required placeholder="เช่น อ่านหนังสือ 15 นาที" /></label>`,
    onSubmit: (formData) => {
      const title = String(formData.get("title") || "").trim();
      if (!title || title.length > 100) {
        ctx.notify("กรอกชื่อกิจวัตรไม่เกิน 100 ตัวอักษร");
        return false;
      }
      if (existingHabit) {
        const habitId = existingHabit.id;
        ctx.confirm({
          title: "ยืนยันการแก้ไขกิจวัตร",
          body: `เปลี่ยนชื่อกิจวัตรเป็น “${ctx.esc(title)}” หรือไม่ ประวัติการเช็กเดิมจะคงอยู่`,
          onConfirm: () => {
            ctx.update((state) => {
              const currentHabit = rows(state.habits).find((item) => item.id === habitId);
              if (currentHabit) currentHabit.title = title;
            });
            ctx.notify("บันทึกชื่อกิจวัตรในตัวอย่างแล้ว");
          },
        });
        return true;
      }
      const habit = { id: idFor("habit", ctx.state.habits), title, checks: [] };
      ctx.confirm({
        title: "ยืนยันการเพิ่มกิจวัตร",
        body: `เพิ่มกิจวัตร “${ctx.esc(title)}” ในตัวอย่างหรือไม่`,
        onConfirm: () => {
          ctx.update((state) => { state.habits.push(habit); });
          ctx.notify("เพิ่มกิจวัตรในตัวอย่างแล้ว");
        },
      });
      return true;
    },
  });
}

function addTransaction(ctx) {
  const date = datePrefillForMonth(safeMonth(ctx.state.financeMonth, ctx.state.date), ctx.state.date);
  ctx.openDialog({
    title: "เพิ่มรายการการเงิน",
    submitLabel: "ตรวจสอบรายการ",
    body: `<label class="lf-field"><span>ชื่อรายการ</span><input name="title" maxlength="120" required /></label>
      <div class="lf-form-row"><label class="lf-field"><span>ประเภท</span><select name="type"><option value="expense">รายจ่าย</option><option value="income">รายรับ</option></select></label><label class="lf-field"><span>จำนวนเงิน (บาท)</span><input name="amount" type="number" min="0.01" step="0.01" required /></label></div>
      <div class="lf-form-row"><label class="lf-field"><span>วันที่</span><input name="date" type="date" value="${ctx.esc(date)}" required /></label><label class="lf-field"><span>หมวดหมู่</span><input name="category" maxlength="60" placeholder="เช่น อาหาร หรือ รายได้" required /></label></div>`,
    onSubmit: (formData) => {
      const title = String(formData.get("title") || "").trim();
      const type = String(formData.get("type") || "");
      const amount = Number(formData.get("amount"));
      const transactionDate = String(formData.get("date") || "");
      const category = String(formData.get("category") || "").trim();
      if (!title || !["income", "expense"].includes(type) || !Number.isFinite(amount) || amount <= 0 || !validateISODate(transactionDate) || !category) {
        ctx.notify("กรอกชื่อ ประเภท จำนวนเงิน วันที่ และหมวดหมู่ให้ครบถ้วน");
        return false;
      }
      const transaction = { id: idFor("transaction", ctx.state.transactions), title, type, amount, date: transactionDate, category };
      const typeLabel = type === "income" ? "รายรับ" : "รายจ่าย";
      ctx.confirm({
        title: "ยืนยันรายการการเงิน",
        body: `ตรวจสอบรายการ: ${ctx.esc(title)} · ${typeLabel} · ${ctx.esc(ctx.money(amount))} · วันที่ ${ctx.esc(ctx.dateLabel(transactionDate, "short"))} · หมวดหมู่ ${ctx.esc(category)} บันทึกในตัวอย่างหรือไม่`,
        onConfirm: () => {
          ctx.update((state) => { state.transactions.push(transaction); });
          ctx.notify("บันทึกรายการในตัวอย่างแล้ว");
        },
      });
      return true;
    },
  });
}

function saveBudget(element, ctx) {
  const form = formFor(element, "lf-budget-form");
  if (!form) return;
  if (typeof form.reportValidity === "function" && !form.reportValidity()) return;
  const formData = new FormData(form);
  const budgetValue = String(formData.get("budget") ?? "").trim();
  if (!budgetValue) {
    ctx.notify("กรอกงบประมาณเป็นตัวเลขตั้งแต่ศูนย์ขึ้นไป");
    return;
  }
  const budget = Number(budgetValue);
  if (!Number.isFinite(budget) || budget < 0) {
    ctx.notify("งบประมาณต้องเป็นตัวเลขตั้งแต่ศูนย์ขึ้นไป");
    return;
  }
  const month = safeMonth(ctx.state.financeMonth, ctx.state.date);
  const monthLabel = ctx.dateLabel(`${month}-01`, "month");
  ctx.confirm({
    title: "ยืนยันงบประมาณ",
    body: `ตั้งงบรายจ่ายสำหรับ${ctx.esc(monthLabel)}เป็น ${ctx.esc(ctx.money(budget))} ในตัวอย่างหรือไม่`,
    onConfirm: () => {
      ctx.update((state) => {
        if (!state.budgets || typeof state.budgets !== "object" || Array.isArray(state.budgets)) state.budgets = {};
        state.budgets[month] = budget;
      });
      ctx.notify("บันทึกงบประมาณในตัวอย่างแล้ว");
    },
  });
}

function payBill(id, ctx) {
  const bill = rows(ctx.state.bills).find((item) => item.id === id);
  if (!bill || bill.paid) return;
  ctx.confirm({
    title: "ยืนยันการชำระบิล",
    body: `ทำเครื่องหมายว่า “${ctx.esc(bill.title)}” จำนวน ${ctx.esc(ctx.money(number(bill.amount)))} ชำระแล้วในตัวอย่างหรือไม่ การยืนยันนี้ไม่ได้ส่งเงินหรือเชื่อมบริการชำระเงิน`,
    onConfirm: () => {
      ctx.update((state) => {
        const current = rows(state.bills).find((item) => item.id === id);
        if (current) current.paid = true;
      });
      ctx.notify("อัปเดตสถานะบิลในตัวอย่างแล้ว");
    },
  });
}

function saveReview(element, ctx) {
  const formData = fieldData(element, "lf-review-form");
  if (!formData) return;
  const note = String(formData.get("reviewNote") || "").trim();
  const week = reviewWeek(ctx.state);
  const noteSummary = note ? ctx.esc(note).replace(/\r?\n/g, "<br>") : "ไม่มีข้อความโน้ต";
  ctx.confirm({
    title: "ยืนยันบันทึกโน้ต",
    body: `บันทึกโน้ตทบทวนของสัปดาห์ ${ctx.esc(ctx.dateLabel(week, "short"))} ถึง ${ctx.esc(ctx.dateLabel(addDays(week, 6), "short"))} ในตัวอย่างหรือไม่<br>โน้ต: ${noteSummary}`,
    onConfirm: () => {
      ctx.update((state) => {
        if (!state.reviewNotesByWeek || typeof state.reviewNotesByWeek !== "object") state.reviewNotesByWeek = {};
        state.reviewNotesByWeek[week] = note;
        state.reviewNote = note;
        state.reviewWeek = week;
      });
      ctx.notify("บันทึกโน้ตทบทวนในตัวอย่างแล้ว");
    },
  });
}

function saveProfile(element, ctx) {
  const formData = fieldData(element, "lf-profile-form");
  if (!formData) return;
  const name = String(formData.get("name") || "").trim();
  const mode = String(formData.get("mode") || "");
  const existingMode = String(ctx.state.profile?.mode || "");
  if (!name || name.length > 80 || !(["professional", "personal", "seller"].includes(mode) || mode === existingMode)) {
    ctx.notify("กรอกชื่อและเลือกรูปแบบการทำงานที่ถูกต้อง");
    return;
  }
  const modeLabels = { professional: "เน้นงานอาชีพ", personal: "เน้นชีวิตส่วนตัว", seller: "ผู้ขาย" };
  const modeLabel = modeLabels[mode] || `ค่าปัจจุบัน ${mode}`;
  ctx.confirm({
    title: "ยืนยันการตั้งค่าโปรไฟล์",
    body: `บันทึกชื่อ ${ctx.esc(name)} และรูปแบบการทำงาน “${ctx.esc(modeLabel)}” ในตัวอย่างหรือไม่`,
    onConfirm: () => {
      ctx.update((state) => {
        if (!state.profile || typeof state.profile !== "object") state.profile = {};
        state.profile.name = name;
        state.profile.mode = mode;
      });
      ctx.notify("บันทึกการตั้งค่าในตัวอย่างแล้ว");
    },
  });
}

function openPreviewGallery(ctx) {
  const items = [
    ["empty", "ไม่มีข้อมูล", "อธิบายเหตุผลที่รายการยังไม่แสดง และให้ทางกลับไปยังหน้าปกติ."],
    ["loading", "กำลังโหลด", "แสดงว่ากำลังรอข้อมูล โดยไม่แสดงตัวเลขปลอม."],
    ["error", "เกิดข้อผิดพลาด", "บอกว่าข้อมูลยังไม่พร้อม และมีปุ่มลองอีกครั้ง."],
    ["offline", "ออฟไลน์", "แจ้งว่าอุปกรณ์ไม่มีการเชื่อมต่อ พร้อมทางกลับสู่ข้อมูลตัวอย่าง."],
  ];
  ctx.openDialog({
    title: "แกลเลอรีสถานะหน้าจอ",
    submitLabel: "ปิด",
    body: `<p class="lf-muted">ตัวอย่างสถานะสำหรับดูรูปแบบหน้าจอ ทุกปุ่มทำงานในตัวอย่างนี้เท่านั้น</p><div class="lf-preview-grid">${items.map(([id, title, detail]) => `<article class="lf-preview-tile"><h3>${ctx.esc(title)}</h3><p>${ctx.esc(detail)}</p><button class="button ghost" type="button" data-action="lf-preview-case" data-state="${id}">เปิดตัวอย่าง</button></article>`).join("")}</div>`,
    onSubmit: () => true,
  });
}

function openPreviewCase(state, ctx) {
  const copy = {
    empty: { title: "ตัวอย่าง: ไม่มีข้อมูล", body: "ไม่มีรายการในช่วงที่เลือก จึงยังไม่มีตัวเลขให้สรุป สถานะนี้เป็นตัวอย่างข้อความสำหรับหน้าว่าง", button: "กลับไปดูข้อมูลตัวอย่าง" },
    loading: { title: "ตัวอย่าง: กำลังโหลด", body: "กำลังรอข้อมูลในตัวอย่างนี้ ไม่มีการเรียกบริการหรือค้างรอจริง", button: "ลองอีกครั้ง" },
    error: { title: "ตัวอย่าง: เกิดข้อผิดพลาด", body: "ไม่สามารถแสดงข้อมูลของหน้านี้ได้ในตัวอย่างสถานะ ลองกลับไปดูข้อมูลตัวอย่างตามปกติ", button: "ลองอีกครั้ง" },
    offline: { title: "ตัวอย่าง: ออฟไลน์", body: "อุปกรณ์ออฟไลน์ในตัวอย่างนี้ ข้อมูลหน้าจอยังคงเป็นข้อมูลทดลองที่บันทึกในเครื่อง", button: "กลับไปดูข้อมูลตัวอย่าง" },
  }[state];
  if (!copy) return;
  const loading = state === "loading";
  ctx.openDialog({
    title: copy.title,
    submitLabel: "ปิด",
    body: `<div class="lf-state-example">${loading ? `<span class="lf-spinner" aria-hidden="true"></span>` : ""}<p class="lf-muted">${ctx.esc(copy.body)}</p><button class="button ghost" type="button" data-action="lf-preview-retry">${ctx.esc(copy.button)}</button></div>`,
    onSubmit: () => true,
  });
}

function openNormalPreview(ctx) {
  ctx.openDialog({
    title: "กลับสู่หน้าปกติ",
    submitLabel: "กลับสู่หน้าปกติ",
    body: `<p class="lf-muted">แกลเลอรีสถานะปิดแล้ว ข้อมูลตัวอย่างและหน้าปัจจุบันยังอยู่เหมือนเดิม ไม่มีการลองเชื่อมต่อภายนอก</p>`,
    onSubmit: () => true,
  });
}

export function handleLifeFinance(action, element, ctx) {
  if (action === "lf-goal-open") {
    const id = element?.dataset?.id;
    if (rows(ctx.state.goals).some((goal) => goal.id === id)) {
      ctx.update((state) => { state.goalId = id; });
      ctx.navigate("goal-detail");
    }
    return true;
  }
  if (action === "lf-create-goal") {
    openGoalForm(ctx);
    return true;
  }
  if (action === "lf-goal-scope") {
    const scope = element?.dataset?.scope;
    if (["all", "work", "life"].includes(scope)) ctx.update((state) => { state.goalScope = scope; });
    return true;
  }
  if (action === "lf-edit-goal") {
    const goal = rows(ctx.state.goals).find((item) => item.id === element?.dataset?.id);
    if (goal) openGoalForm(ctx, goal);
    return true;
  }
  if (action === "lf-focus-habits") {
    const section = document.getElementById("lf-habits-today");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
    section?.querySelector("button")?.focus({ preventScroll: true });
    return true;
  }
  if (action === "lf-create-habit") {
    openHabitForm(ctx);
    return true;
  }
  if (action === "lf-edit-habit") {
    const habit = rows(ctx.state.habits).find((item) => item.id === element?.dataset?.id);
    if (habit) openHabitForm(ctx, habit);
    return true;
  }
  if (action === "lf-create-transaction") {
    addTransaction(ctx);
    return true;
  }
  if (action === "lf-finance-month") {
    const delta = Number(element?.dataset?.delta);
    if (!Number.isFinite(delta) || ![-1, 1].includes(delta)) return true;
    ctx.update((state) => { state.financeMonth = shiftMonth(safeMonth(state.financeMonth, state.date), delta); });
    return true;
  }
  if (action === "lf-finance-tab") {
    const tab = element?.dataset?.tab;
    if (["overview", "transactions"].includes(tab)) ctx.update((state) => { state.financeTab = tab; });
    return true;
  }
  if (action === "lf-save-budget") {
    saveBudget(element, ctx);
    return true;
  }
  if (action === "lf-pay-bill") {
    payBill(element?.dataset?.id, ctx);
    return true;
  }
  if (action === "lf-insight-tab") {
    const tab = element?.dataset?.tab;
    if (INSIGHT_TABS.some(([id]) => id === tab)) ctx.update((state) => { state.insightTab = tab; });
    return true;
  }
  if (action === "lf-review-week") {
    const delta = Number(element?.dataset?.delta);
    if (!Number.isFinite(delta) || ![-7, 7].includes(delta)) return true;
    ctx.update((state) => { state.reviewWeek = addDays(reviewWeek(state), delta); });
    return true;
  }
  if (action === "lf-save-review") {
    saveReview(element, ctx);
    return true;
  }
  if (action === "lf-save-profile") {
    saveProfile(element, ctx);
    return true;
  }
  if (action === "lf-preview-gallery") {
    openPreviewGallery(ctx);
    return true;
  }
  if (action === "lf-preview-case") {
    openPreviewCase(element?.dataset?.state, ctx);
    return true;
  }
  if (action === "lf-preview-retry") {
    openNormalPreview(ctx);
    return true;
  }
  if (action.startsWith("change:")) {
    const field = action.slice("change:".length);
    if (field === "finance-month") {
      const value = String(element?.value || "");
      if (/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) ctx.update((state) => { state.financeMonth = value; });
      return true;
    }
    return false;
  }
  return false;
}

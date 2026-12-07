import { SAMPLE_DATE } from './data.mjs';

const OPS_STYLES = '<style data-operations-styles>' +
  '.ops-page{display:grid;gap:1rem;min-width:0}.ops-page .card{padding:16px}.ops-page button.card{font:inherit;text-align:left;color:inherit}.ops-toolbar{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}.ops-split{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(16rem,.85fr);gap:1rem}.ops-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem}.ops-field{display:grid;gap:.35rem;min-width:0}.ops-field input,.ops-field select,.ops-search{width:100%;min-height:42px;border:1px solid var(--line,#e9e6f2);border-radius:10px;background:var(--surface,#fff);padding:.55rem .7rem;color:inherit;font:inherit}.ops-search{max-width:25rem}.ops-filter-row{display:flex;align-items:center;gap:.4rem;overflow-x:auto;padding:.15rem 0}.ops-filter-row .button{white-space:nowrap}.ops-count{white-space:nowrap}.ops-task-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.7rem}.ops-task-main{min-width:0}.ops-task-title,.ops-agenda-title{border:0;background:none;padding:0;color:inherit;font:inherit;font-weight:600;text-align:left;cursor:pointer}.ops-task-title{max-width:100%;overflow-wrap:anywhere}.ops-task-meta{display:flex;flex-wrap:wrap;gap:.3rem .65rem;margin-top:.3rem}.ops-task-actions{display:flex;align-items:center;justify-content:flex-end;gap:.35rem;flex-wrap:wrap}.ops-complete{width:2.25rem;height:2.25rem;border:1px solid var(--line,#e9e6f2);border-radius:50%;background:var(--surface,#fff);color:inherit;display:inline-grid;place-items:center;cursor:pointer}.ops-complete[aria-pressed=true]{background:var(--brand-soft,#f0edff);color:var(--brand-dark,#5546a7)}.ops-week-strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.4rem}.ops-month-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.3rem}.ops-day-cell{min-width:0;min-height:4.3rem;display:grid;align-content:start;justify-items:start;gap:.2rem;padding:.45rem;border:1px solid var(--line,#e9e6f2);border-radius:10px;background:var(--surface,#fff);color:inherit;text-align:left;cursor:pointer}.ops-day-cell[aria-pressed=true]{border-color:var(--brand,#7664d8);background:var(--brand-soft,#f0edff)}.ops-day-cell[aria-current=date]{font-weight:700}.ops-day-cell[data-outside-month=true]{color:var(--muted,#807a91);opacity:.55}.ops-week-cell{min-height:4.7rem}.ops-weekday{font-size:.76rem}.ops-calendar-count{font-size:.7rem;color:var(--muted,#7b7590)}.ops-agenda{display:grid;gap:0}.ops-agenda-row{display:grid;grid-template-columns:4.2rem minmax(0,1fr) auto;align-items:center;gap:.65rem;border-bottom:1px solid var(--line,#e9e6f2);padding:.7rem 0}.ops-agenda-time{font-variant-numeric:tabular-nums;white-space:nowrap}.ops-agenda-copy{min-width:0}.ops-agenda-copy small{display:block;margin-top:.2rem}.ops-agenda-actions{display:flex;gap:.35rem;align-items:center}.ops-year-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.7rem}.ops-month-button{min-height:6rem;display:grid;align-content:start;gap:.3rem;text-align:left}.ops-priority-list{display:grid;gap:.45rem}.ops-priority-item{display:flex;align-items:flex-start;gap:.55rem}.ops-progress{display:grid;gap:.4rem}.ops-progress .progress{overflow:hidden}.ops-progress .progress span{display:block;height:100%;background:var(--brand,#7664d8)}.ops-project-board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}[data-project-view][hidden]{display:none!important}.ops-board-column{min-width:0}.ops-project-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.7rem}.ops-entry-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.7rem}.ops-muted-note{line-height:1.6}.ops-domain-dot{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--brand,#7664d8);vertical-align:middle;margin-right:.35rem}.ops-form-note{grid-column:1/-1}.ops-overflow{min-width:0;overflow-wrap:anywhere}.ops-stacked{display:grid;gap:.65rem}.ops-empty-actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.75rem}.ops-day-labels{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.3rem;text-align:center}.ops-day-labels span{font-size:.75rem;color:var(--muted,#7b7590)}.ops-calendar-month{display:grid;gap:.45rem}.ops-priority-section{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:1rem}@media(max-width:850px){.ops-split,.ops-priority-section{grid-template-columns:1fr}.ops-year-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.ops-week-strip{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:600px){.ops-field-grid{grid-template-columns:1fr}.ops-task-row{grid-template-columns:auto minmax(0,1fr)}.ops-task-actions{grid-column:2;justify-content:flex-start}.ops-week-strip{grid-template-columns:repeat(7,minmax(4.4rem,1fr));overflow-x:auto;padding-bottom:.25rem}.ops-day-cell{min-height:4rem}.ops-month-grid,.ops-day-labels{gap:.18rem}.ops-day-cell{padding:.3rem;min-height:3.7rem}.ops-year-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ops-project-board{grid-template-columns:1fr}.ops-agenda-row{grid-template-columns:3.2rem minmax(0,1fr)}.ops-agenda-actions{grid-column:2;justify-content:flex-start}.ops-month-button{min-height:5rem}.ops-search{max-width:none}}' +
  '</style>';

const uiByState = new WeakMap();
const taskViews = [
  { id: 'open', label: 'ยังไม่เสร็จ' },
  { id: 'planned', label: 'วางแผนแล้ว' },
  { id: 'overdue', label: 'เลยกำหนด' },
  { id: 'done', label: 'เสร็จแล้ว' },
  { id: 'all', label: 'ทั้งหมด' },
];
const domainLabels = {
  work: 'งาน',
  health: 'สุขภาพ',
  finance: 'การเงิน',
  growth: 'การพัฒนา',
  personal: 'ส่วนตัว',
  life: 'ชีวิต',
};

function uiState(state) {
  if (!state || typeof state !== 'object') return { taskQuery: '', taskDomain: 'all', taskTiming: 'all', projectLayout: 'list' };
  if (!uiByState.has(state)) {
    uiByState.set(state, { taskQuery: '', taskDomain: 'all', taskTiming: 'all', projectLayout: 'list' });
  }
  return uiByState.get(state);
}

function esc(ctx, value) {
  return ctx.esc(String(value == null ? '' : value));
}

function fmt(source, values) {
  return source.replace(/\{(\d+)\}/g, (match, index) =>
    values[index] == null ? '' : String(values[index]),
  );
}

function icon(ctx, name, size) {
  try {
    return ctx.icon(name, size || 18);
  } catch {
    return '';
  }
}

function dateText(ctx, value, format) {
  if (!value) return 'ยังไม่วางแผน';
  return esc(ctx, ctx.dateLabel(value, format || 'short'));
}

function dayNumber(value) {
  return Number(String(value || '').slice(-2));
}

function shiftMonth(isoDate, amount) {
  const date = new Date(isoDate + 'T12:00:00Z');
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + amount);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.toISOString().slice(0, 10);
}

function shiftYear(isoDate, amount) {
  const date = new Date(isoDate + 'T12:00:00Z');
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCFullYear(date.getUTCFullYear() + amount);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return date.toISOString().slice(0, 10);
}

function deadlineText(ctx, value) {
  return value ? dateText(ctx, value) : 'ไม่มีกำหนด';
}

function moneyText(ctx, value) {
  return esc(ctx, ctx.money(Number(value) || 0));
}

function arr(state, key) {
  return Array.isArray(state && state[key]) ? state[key] : [];
}

function actionButton(ctx, action, label, variant, attributes, symbol) {
  const attrs = attributes || '';
  const iconHtml = symbol ? icon(ctx, symbol, 17) : '';
  return fmt(
    '<button type="button" class="button {0} {1}" data-action="{2}" {3}>{4}<span>{5}</span></button>',
    [variant === 'primary' ? 'primary' : 'ghost', attrs.className || '', esc(ctx, action), attrs.html || '', iconHtml, esc(ctx, label)],
  );
}

function header(ctx, title, description, actions) {
  return ctx.header(title, description, actions || '');
}

function idAttr(ctx, id) {
  return 'data-id="' + esc(ctx, id) + '"';
}

function goalById(state, id) {
  return arr(state, 'goals').find((goal) => goal.id === id) || null;
}

function projectById(state, id) {
  return arr(state, 'projects').find((project) => project.id === id) || null;
}

function taskById(state, id) {
  return arr(state, 'tasks').find((task) => task.id === id) || null;
}

function domainName(value) {
  return domainLabels[value] || 'ทั่วไป';
}

function taskMatchesView(task, view, state) {
  const today = state.date;
  if (view === 'done') return task.status === 'done';
  if (view === 'overdue') return task.status !== 'done' && task.dueDate && task.dueDate < today;
  if (view === 'planned') return task.status !== 'done' && Boolean(task.date);
  if (view === 'open') return task.status !== 'done';
  return true;
}

function taskUiMatches(task, ui) {
  if (ui.taskDomain !== 'all' && task.domain !== ui.taskDomain) return false;
  if (ui.taskTiming === 'planned' && !task.date) return false;
  if (ui.taskTiming === 'unscheduled' && task.date) return false;
  if (ui.taskQuery) {
    const searchable = [task.title, domainName(task.domain), task.date, task.dueDate]
      .filter(Boolean).join(' ').toLocaleLowerCase();
    if (!searchable.includes(ui.taskQuery.toLocaleLowerCase())) return false;
  }
  return true;
}

function taskMeta(state, ctx, task) {
  const meta = [];
  if (task.date) meta.push('<span class="badge">วันวางแผน ' + dateText(ctx, task.date) + '</span>');
  meta.push('<span class="badge">เส้นตาย ' + deadlineText(ctx, task.dueDate) + '</span>');
  if (task.time) meta.push('<span class="muted">เวลา ' + esc(ctx, task.time) + '</span>');
  if (Number(task.duration) > 0) meta.push('<span class="muted">' + esc(ctx, task.duration) + ' นาที</span>');
  if (task.domain) meta.push('<span class="muted"><span class="ops-domain-dot" aria-hidden="true"></span>' + esc(ctx, domainName(task.domain)) + '</span>');
  const goal = goalById(state, task.goalId);
  if (goal) meta.push('<span class="muted">เป้าหมาย ' + esc(ctx, goal.title) + '</span>');
  const project = projectById(state, task.projectId);
  if (project) meta.push('<span class="muted">โครงการ ' + esc(ctx, project.title) + '</span>');
  return meta.join('');
}

function taskRow(state, ctx, task, options) {
  const opts = options || {};
  const ui = uiState(state);
  const done = task.status === 'done';
  const title = esc(ctx, task.title || 'งานไม่มีชื่อ');
  const domain = esc(ctx, task.domain || '');
  const timing = task.date ? 'planned' : 'unscheduled';
  const search = esc(ctx, [task.title, domainName(task.domain), task.date, task.dueDate].filter(Boolean).join(' ').toLocaleLowerCase());
  const hidden = taskUiMatches(task, ui) ? '' : ' hidden';
  const toggleLabel = done ? 'ทำเครื่องหมายว่ายังไม่เสร็จ: ' : 'ทำเครื่องหมายว่าเสร็จ: ';
  const planAction = opts.inbox
    ? actionButton(ctx, 'ops-plan-inbox', 'วางแผนวันนี้', 'ghost', { html: idAttr(ctx, task.id) }, 'calendar-days')
    : actionButton(ctx, 'ops-timeblock-task', 'จัดเวลา', 'ghost', { html: idAttr(ctx, task.id) }, 'clock');
  return fmt(
    '<article class="task-row list-row ops-task-row" data-ops-task-row data-domain="{0}" data-planned="{1}" data-search="{2}"{3}>' +
      '<button type="button" class="ops-complete" data-action="task-toggle" {4} aria-label="{5}" aria-pressed="{6}">{7}</button>' +
      '<div class="ops-task-main"><div class="ops-toolbar"><button type="button" class="ops-task-title" data-action="ops-edit-task" {4}>{8}</button>{9}</div>' +
      '<div class="ops-task-meta">{10}</div></div>' +
      '<div class="ops-task-actions">{11}<button type="button" class="button ghost" data-action="ops-edit-task" {4} aria-label="แก้ไขแผน: {12}">' + icon(ctx, 'edit', 16) + '<span>รายละเอียด</span></button></div>' +
    '</article>',
    [
      domain,
      timing,
      search,
      hidden,
      idAttr(ctx, task.id),
      esc(ctx, toggleLabel + (task.title || 'งานไม่มีชื่อ')),
      done ? 'true' : 'false',
      icon(ctx, done ? 'circle-check' : 'circle', 18),
      title,
      task.priority ? '<span class="pill">สำคัญ</span>' : '',
      taskMeta(state, ctx, task),
      planAction,
      title,
    ],
  );
}

function taskRows(state, ctx, tasks, options) {
  if (!tasks.length) return '';
  return tasks.map((task) => taskRow(state, ctx, task, options)).join('');
}

function renderInbox(state, ctx) {
  const tasks = arr(state, 'tasks').filter((task) => task.status !== 'done' && !task.date);
  const notes = arr(state, 'notes').slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const actions = actionButton(ctx, 'capture', 'เพิ่มงาน', 'primary', { html: 'data-type="task"' }, 'plus') +
    actionButton(ctx, 'capture', 'เพิ่มบันทึก', 'ghost', { html: 'data-type="note"' }, 'file-text');
  const noteRows = notes.length
    ? notes.map((note) => '<div class="list-row"><div><strong>' + esc(ctx, note.title || 'บันทึก') + '</strong><p class="muted">' + esc(ctx, note.body || '') + '</p></div><span class="muted">' + dateText(ctx, note.date) + '</span></div>').join('')
    : '<div class="empty"><p>ยังไม่มีบันทึกในกล่องรับเข้า</p></div>';
  return OPS_STYLES +
    '<div class="ops-page ops-inbox" data-ops-route="inbox">' +
      header(ctx, 'กล่องรับเข้า', 'รวบรวมงานที่ยังไม่วางแผน แล้วเลือกวันให้เหมาะกับคุณ', actions) +
      '<div class="ops-split"><section class="card"><div class="card-head"><div><h2>งานที่ยังไม่วางแผน</h2><p class="muted">' + tasks.length + ' รายการ</p></div></div>' +
        (tasks.length ? '<div class="stack">' + taskRows(state, ctx, tasks, { inbox: true }) + '</div>' : '<div class="empty"><p>ไม่มีงานค้างวางแผน</p><p class="muted">เพิ่มงานใหม่หรือไปดูรายการงานทั้งหมด</p><div class="ops-empty-actions">' + actionButton(ctx, 'capture', 'เพิ่มงาน', 'primary', { html: 'data-type="task"' }, 'plus') + actionButton(ctx, 'navigate', 'ดูงานทั้งหมด', 'ghost', { html: 'data-route="tasks"' }, 'list-todo') + '</div></div>') +
      '</section><section class="card"><div class="card-head"><div><h2>บันทึกล่าสุด</h2><p class="muted">จดสิ่งที่อยากเก็บไว้โดยไม่ต้องแปลงเป็นงาน</p></div>' + actionButton(ctx, 'capture', 'เพิ่มบันทึก', 'ghost', { html: 'data-type="note"' }, 'plus') + '</div><div class="stack">' + noteRows + '</div></section></div>' +
    '</div>';
}

function taskViewCounts(state) {
  const tasks = arr(state, 'tasks');
  const counts = {};
  taskViews.forEach((view) => { counts[view.id] = tasks.filter((task) => taskMatchesView(task, view.id, state)).length; });
  return counts;
}

function taskFiltersHtml(state, ctx, ui) {
  const counts = taskViewCounts(state);
  const active = taskViews.some((view) => view.id === state.taskFilter) ? state.taskFilter : 'open';
  const tabs = taskViews.map((view) =>
    '<button type="button" class="button ' + (active === view.id ? 'primary' : 'ghost') + '" data-action="ops-set-task-view" data-view="' + view.id + '" aria-pressed="' + (active === view.id) + '">' +
      esc(ctx, view.label) + '<span class="muted"> ' + counts[view.id] + '</span></button>',
  ).join('');
  const domains = ['all'].concat(Array.from(new Set(arr(state, 'tasks').map((task) => task.domain).filter(Boolean))));
  const domainButtons = domains.map((domain) => {
    const selected = ui.taskDomain === domain;
    const label = domain === 'all' ? 'ทุกด้าน' : domainName(domain);
    return '<button type="button" class="button ' + (selected ? 'primary' : 'ghost') + '" data-action="ops-set-task-domain" data-domain="' + esc(ctx, domain) + '" aria-pressed="' + selected + '">' + esc(ctx, label) + '</button>';
  }).join('');
  const timings = [
    { id: 'all', label: 'ทุกวันวางแผน' },
    { id: 'planned', label: 'วางแผนแล้ว' },
    { id: 'unscheduled', label: 'ยังไม่วางแผน' },
  ].map((item) =>
    '<button type="button" class="button ' + (ui.taskTiming === item.id ? 'primary' : 'ghost') + '" data-action="ops-set-task-timing" data-timing="' + item.id + '" aria-pressed="' + (ui.taskTiming === item.id) + '">' + esc(ctx, item.label) + '</button>',
  ).join('');
  return '<section class="card ops-stacked"><div class="ops-toolbar" role="group" aria-label="มุมมองงาน">' + tabs + '</div>' +
    '<label class="ops-field"><span class="muted">ค้นหางาน</span><input class="ops-search" type="search" data-change="ops-task-search" value="' + esc(ctx, ui.taskQuery) + '" placeholder="พิมพ์ชื่องานหรือด้านงาน" /></label>' +
    '<div><p class="muted">ด้านงาน</p><div class="ops-filter-row" role="group" aria-label="กรองตามด้านงาน">' + domainButtons + '</div></div>' +
    '<div><p class="muted">วันวางแผน</p><div class="ops-filter-row" role="group" aria-label="กรองตามวันวางแผน">' + timings + '</div></div></section>';
}

function renderTasks(state, ctx) {
  const ui = uiState(state);
  const view = taskViews.some((item) => item.id === state.taskFilter) ? state.taskFilter : 'open';
  const filteredView = arr(state, 'tasks').filter((task) => taskMatchesView(task, view, state));
  const initialVisible = filteredView.filter((task) => taskUiMatches(task, ui)).length;
  const rescueCount = rescueCandidates(state).length;
  const actions = actionButton(ctx, 'capture', 'เพิ่มงาน', 'primary', { html: 'data-type="task"' }, 'plus') +
    actionButton(ctx, 'ops-open-rescue', 'ทบทวนงานที่เลื่อน', 'ghost', { html: rescueCount ? '' : 'disabled' }, 'rotate-ccw');
  const listContent = filteredView.length
    ? '<div class="stack ops-task-list">' + taskRows(state, ctx, filteredView) + '</div><div class="empty ops-filter-empty" data-filter-empty hidden><p>ไม่พบงานที่ตรงกับตัวกรอง</p></div>'
    : '<div class="empty"><p>ไม่มีงานในมุมมองนี้</p><p class="muted">เพิ่มงานหรือเลือกมุมมองอื่นเพื่อดูรายการ</p></div>';
  return OPS_STYLES +
    '<div class="ops-page ops-tasks" data-ops-route="tasks">' +
      header(ctx, 'งานทั้งหมด', 'ดูงานตามสถานะ วันวางแผน และเส้นตาย', actions) +
      taskFiltersHtml(state, ctx, ui) +
      '<section class="card"><div class="card-head"><div><h2>รายการงาน</h2><p class="muted" aria-live="polite" data-visible-count>' + initialVisible + ' รายการ</p></div></div>' + listContent + '</section>' +
    '</div>';
}

function applyTaskFilters(root, state, ui) {
  if (!root) return;
  const rows = Array.from(root.querySelectorAll('[data-ops-task-row]'));
  let visible = 0;
  rows.forEach((row) => {
    const query = ui.taskQuery.toLocaleLowerCase();
    const matches = (ui.taskDomain === 'all' || row.dataset.domain === ui.taskDomain) &&
      (ui.taskTiming === 'all' || row.dataset.planned === ui.taskTiming) &&
      (!query || (row.dataset.search || '').includes(query));
    row.hidden = !matches;
    if (matches) visible += 1;
  });
  const count = root.querySelector('[data-visible-count]');
  if (count) count.textContent = visible + ' รายการ';
  const empty = root.querySelector('[data-filter-empty]');
  if (empty) empty.hidden = visible > 0;
}

function formField(ctx, label, name, value, type, attributes) {
  return '<label class="ops-field"><span>' + esc(ctx, label) + '</span><input type="' + (type || 'text') + '" name="' + esc(ctx, name) + '" value="' + esc(ctx, value == null ? '' : value) + '" ' + (attributes || '') + ' /></label>';
}

function formSelect(ctx, label, name, selected, options) {
  const optionHtml = '<option value="">ไม่ระบุ</option>' + options.map((option) =>
    '<option value="' + esc(ctx, option.id) + '"' + (option.id === selected ? ' selected' : '') + '>' + esc(ctx, option.title) + '</option>',
  ).join('');
  return '<label class="ops-field"><span>' + esc(ctx, label) + '</span><select name="' + esc(ctx, name) + '">' + optionHtml + '</select></label>';
}

function fieldValue(formData, name) {
  if (formData && typeof formData.get === 'function') return String(formData.get(name) || '');
  if (formData && formData[name] != null) return String(formData[name]);
  return '';
}

function openTaskEditor(state, ctx, task) {
  if (!task) return;
  const projects = arr(state, 'projects');
  const goals = arr(state, 'goals');
  const body =
    '<div class="ops-stacked"><p class="muted ops-muted-note">การบันทึกจะปรับงานรายการเดิม วันวางแผนและเส้นตายแยกจากกันเสมอ</p>' +
    '<strong class="ops-overflow">' + esc(ctx, task.title || 'งานไม่มีชื่อ') + '</strong>' +
    '<div class="ops-field-grid">' +
      formField(ctx, 'วันวางแผน', 'date', task.date, 'date') +
      formField(ctx, 'เส้นตาย', 'dueDate', task.dueDate, 'date') +
      formField(ctx, 'เวลา', 'time', task.time, 'time') +
      formField(ctx, 'ระยะเวลา (นาที)', 'duration', task.duration, 'number', 'min="5" step="5"') +
      formSelect(ctx, 'เป้าหมายที่เชื่อมโยง', 'goalId', task.goalId, goals) +
      formSelect(ctx, 'โครงการที่เชื่อมโยง', 'projectId', task.projectId, projects) +
      '<label class="ops-field ops-form-note"><span>ความสำคัญ</span><span><input type="checkbox" name="priority" value="yes"' + (task.priority ? ' checked' : '') + ' /> งานสำคัญที่เลือกไว้</span></label>' +
    '</div></div>';
  ctx.openDialog({
    title: 'รายละเอียดงาน',
    body,
    submitLabel: 'ตรวจทานการเปลี่ยนแปลง',
    onSubmit: (formData) => {
      const change = {
        date: fieldValue(formData, 'date') || null,
        dueDate: fieldValue(formData, 'dueDate') || null,
        time: fieldValue(formData, 'time') || null,
        duration: Math.max(5, Number(fieldValue(formData, 'duration')) || Number(task.duration) || 30),
        goalId: fieldValue(formData, 'goalId') || null,
        projectId: fieldValue(formData, 'projectId') || null,
        priority: Boolean(formData && typeof formData.get === 'function' && formData.get('priority')),
      };
      if (!change.date) change.time = null;
      const linkedBlock = arr(state, 'blocks').find((block) => block.taskId === task.id);
      const reviewTime = (value) => value ? esc(ctx, value) : 'ไม่กำหนด';
      const reviewDuration = (value) => Number(value) > 0 ? esc(ctx, Number(value)) + ' นาที' : 'ไม่กำหนด';
      const changes = [
        '<li>วันวางแผน: ' + dateText(ctx, task.date) + ' → ' + dateText(ctx, change.date) + '</li>',
        '<li>เส้นตาย: ' + deadlineText(ctx, task.dueDate) + ' → ' + deadlineText(ctx, change.dueDate) + '</li>',
        '<li>เวลาเริ่ม: ' + reviewTime(task.time) + ' → ' + reviewTime(change.time) + '</li>',
        '<li>ระยะเวลา: ' + reviewDuration(task.duration) + ' → ' + reviewDuration(change.duration) + '</li>',
        '<li>ความสำคัญ: ' + (task.priority ? 'สำคัญ' : 'ไม่สำคัญ') + ' → ' + (change.priority ? 'สำคัญ' : 'ไม่สำคัญ') + '</li>',
        '<li>เป้าหมาย: ' + esc(ctx, goalById(state, task.goalId)?.title || 'ไม่ระบุ') + ' → ' + esc(ctx, goalById(state, change.goalId)?.title || 'ไม่ระบุ') + '</li>',
        '<li>โครงการ: ' + esc(ctx, projectById(state, task.projectId)?.title || 'ไม่ระบุ') + ' → ' + esc(ctx, projectById(state, change.projectId)?.title || 'ไม่ระบุ') + '</li>',
      ].join('');
      ctx.confirm({
        title: 'ยืนยันการแก้ไขงานเดิม',
        body: '<p>' + esc(ctx, task.title || 'งานไม่มีชื่อ') + '</p><ul>' + changes + '</ul>' +
          (linkedBlock ? '<p class="muted">' + (change.date ? 'ช่วงเวลาที่เชื่อมกับงานนี้จะย้ายตามวัน เวลา และระยะเวลาที่บันทึก' : 'การลบวันวางแผนจะนำช่วงเวลาที่เชื่อมกับงานนี้ออกด้วย') + '</p>' : '') +
          '<p class="muted">สถานะเดิมจะคงอยู่ เส้นตายใช้ค่าที่แสดงด้านบน</p>',
        onConfirm: () => {
          ctx.update((nextState) => {
            const existing = taskById(nextState, task.id);
            if (!existing) return;
            existing.date = change.date;
            existing.dueDate = change.dueDate;
            existing.time = change.time;
            existing.duration = change.duration;
            existing.goalId = change.goalId;
            existing.projectId = change.projectId;
            existing.priority = change.priority;
            const block = arr(nextState, 'blocks').find((item) => item.taskId === task.id);
            if (block && change.date) {
              block.date = change.date;
              block.time = change.time;
              block.duration = change.duration;
            }
            if (block && !change.date) nextState.blocks = nextState.blocks.filter((item) => item.taskId !== task.id);
          });
          ctx.notify('บันทึกการแก้ไขงานแล้ว');
        },
      });
    },
  });
}

function rescueCandidates(state) {
  return arr(state, 'tasks')
    .filter((task) => task.status !== 'done' && (!task.date || task.date < state.date))
    .sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'))
    .slice(0, 5);
}

function openRescue(state, ctx) {
  const candidates = rescueCandidates(state);
  if (!candidates.length) {
    ctx.notify('ไม่มีงานที่ต้องทบทวนวันวางแผน');
    return;
  }
  const proposals = candidates.map((task, index) => ({
    task,
    date: ctx.offsetDate(state.date, index + 1),
    block: arr(state, 'blocks').find((block) => block.taskId === task.id) || null,
  }));
  const list = proposals.map((item) =>
    '<li><strong>' + esc(ctx, item.task.title) + '</strong><br /><span class="muted">วันใหม่ ' +
    dateText(ctx, item.date) + ' · เส้นตายเดิม ' + deadlineText(ctx, item.task.dueDate) + '</span>' +
    (item.block ? '<br /><span class="muted">ช่วงเวลาที่เชื่อมอยู่จะย้ายตาม</span>' : '') + '</li>',
  ).join('');
  ctx.openDialog({
    title: 'ทบทวนงานที่เลื่อน',
    body: '<p class="muted">ตรวจรายการและวันที่เสนอ ก่อนยืนยันการเปลี่ยนวันวางแผน</p><ol>' + list + '</ol>' +
      '<p class="muted">สถานะและเส้นตายเดิมจะไม่เปลี่ยน</p>',
    submitLabel: 'ตรวจทานแผนนี้',
    onSubmit: () => {
      ctx.confirm({
        title: 'ยืนยันวันวางแผนใหม่',
        body: '<ol>' + list + '</ol><p class="muted">จะเปลี่ยนเฉพาะวันวางแผนของงานเดิม' +
          (proposals.some((item) => item.block) ? ' และย้ายช่วงเวลาที่เชื่อมอยู่' : '') + '</p>',
        onConfirm: () => {
          ctx.update((nextState) => {
            proposals.forEach((item) => {
              const existing = taskById(nextState, item.task.id);
              if (existing && existing.status !== 'done') {
                existing.date = item.date;
                const block = arr(nextState, 'blocks').find((entry) => entry.taskId === item.task.id);
                if (block) block.date = item.date;
              }
            });
          });
          ctx.notify('ปรับวันวางแผนแล้ว');
        },
      });
    },
  });
}

function openPlanInboxTask(state, ctx, task) {
  if (!task) return;
  ctx.confirm({
    title: 'วางแผนงานเดิมสำหรับวันนี้',
    body: '<p>' + esc(ctx, task.title) + '</p><p>วันวางแผน: ยังไม่วางแผน → ' +
      dateText(ctx, state.date) + '</p><p class="muted">คงสถานะและเส้นตายเดิม</p>',
    onConfirm: () => {
      ctx.update((nextState) => {
        const existing = taskById(nextState, task.id);
        if (existing) existing.date = state.date;
      });
      ctx.notify('วางแผนงานสำหรับวันนี้แล้ว');
    },
  });
}

function openTimeBlock(state, ctx, task) {
  if (!task) return;
  const linked = arr(state, 'blocks').find((block) => block.taskId === task.id);
  const body = '<div class="ops-stacked"><p>' + esc(ctx, task.title) + '</p>' +
    '<p class="muted">กำหนดช่วงเวลาให้กับงานเดิม วันวางแผนและเส้นตายยังคงแยกจากกัน</p>' +
    '<div class="ops-field-grid">' +
      formField(ctx, 'วันวางแผน', 'date', linked?.date || task.date || state.date, 'date', 'required') +
      formField(ctx, 'เวลาเริ่ม', 'time', linked?.time || task.time || '09:00', 'time', 'required') +
      formField(ctx, 'ระยะเวลา (นาที)', 'duration', linked?.duration || task.duration || 30, 'number', 'min="5" step="5" required') +
      '<p class="muted ops-form-note">เส้นตายเดิม: ' + deadlineText(ctx, task.dueDate) + '</p>' +
    '</div></div>';
  ctx.openDialog({
    title: 'จัดช่วงเวลางาน',
    body,
    submitLabel: 'ตรวจทานช่วงเวลา',
    onSubmit: (formData) => {
      const change = {
        date: fieldValue(formData, 'date') || state.date,
        time: fieldValue(formData, 'time') || '09:00',
        duration: Math.max(5, Number(fieldValue(formData, 'duration')) || Number(task.duration) || 30),
      };
      const review = '<p>' + esc(ctx, task.title) + '</p><ul><li>วันวางแผน: ' +
        dateText(ctx, task.date) + ' → ' + dateText(ctx, change.date) + '</li><li>เวลาเริ่ม: ' +
        esc(ctx, task.time || 'ยังไม่กำหนด') + ' → ' + esc(ctx, change.time) + '</li><li>ระยะเวลา: ' +
        esc(ctx, change.duration) + ' นาที</li><li>เส้นตายคงเดิม: ' + deadlineText(ctx, task.dueDate) +
        '</li></ul><p class="muted">' + (linked ? 'ปรับช่วงเวลาที่เชื่อมอยู่' : 'เพิ่มช่วงเวลาที่เชื่อมกับงานเดิม') + '</p>';
      ctx.confirm({
        title: 'ยืนยันช่วงเวลางาน',
        body: review,
        onConfirm: () => {
          ctx.update((nextState) => {
            const existingTask = taskById(nextState, task.id);
            if (!existingTask) return;
            existingTask.date = change.date;
            existingTask.time = change.time;
            existingTask.duration = change.duration;
            const existingBlock = arr(nextState, 'blocks').find((block) => block.taskId === task.id);
            if (existingBlock) {
              existingBlock.date = change.date;
              existingBlock.time = change.time;
              existingBlock.duration = change.duration;
            } else {
              nextState.blocks.push({
                id: createId('block'),
                title: existingTask.title,
                date: change.date,
                time: change.time,
                duration: change.duration,
                taskId: existingTask.id,
              });
            }
          });
          ctx.notify('บันทึกช่วงเวลาของงานแล้ว');
        },
      });
    },
  });
}

function createId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return prefix + '-' + crypto.randomUUID();
  }
  return prefix + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
}

function scopeMatch(item, scope) {
  if (scope === 'all' || !scope) return true;
  if (!item.domain) return true;
  if (scope === 'work') return item.domain === 'work';
  return item.domain !== 'work';
}

function startOfWeek(iso) {
  const date = new Date(iso + 'T12:00:00Z');
  const day = date.getUTCDay();
  date.setUTCDate(date.getUTCDate() - ((day + 6) % 7));
  return date.toISOString().slice(0, 10);
}

function addDays(ctx, iso, days) {
  return ctx.offsetDate(iso, days);
}

function dayCount(state, date) {
  return arr(state, 'tasks').filter((item) => item.date === date || item.dueDate === date).length +
    arr(state, 'events').filter((item) => item.date === date).length +
    arr(state, 'bills').filter((item) => item.dueDate === date && !item.paid).length;
}

function weekStrip(state, ctx) {
  const start = startOfWeek(state.date);
  const labels = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
  return '<div class="ops-week-strip">' + labels.map((label, index) => {
    const date = addDays(ctx, start, index);
    const count = dayCount(state, date);
    return '<button type="button" class="ops-day-cell ops-week-cell" data-action="select-date" data-date="' +
      esc(ctx, date) + '" aria-pressed="' + (date === state.date) + '" aria-label="' + dateText(ctx, date, 'long') +
      (count ? ', ' + count + ' รายการ' : '') + '">' +
      '<span class="ops-weekday">' + label + '</span><strong>' + dayNumber(date) +
      '</strong><span class="ops-calendar-count">' + (count ? count + ' รายการ' : 'ว่าง') + '</span></button>';
  }).join('') + '</div>';
}

function monthCells(state, ctx, year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const start = new Date(Date.UTC(year, month - 1, 1 - offset));
  const labels = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];
  let html = '<div class="ops-calendar-month"><div class="ops-day-labels">' +
    labels.map((label) => '<span>' + label + '</span>').join('') + '</div><div class="ops-month-grid">';
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const iso = date.toISOString().slice(0, 10);
    const count = dayCount(state, iso);
    const outside = date.getUTCMonth() + 1 !== month;
    html += '<button type="button" class="ops-day-cell" data-action="select-date" data-date="' + iso +
      '" aria-pressed="' + (iso === state.date) + '"' + (iso === state.date ? ' aria-current="date"' : '') +
      ' aria-label="' + dateText(ctx, iso, 'long') + (count ? ', ' + count + ' รายการ' : '') + '"' +
      (outside ? ' data-outside-month="true"' : '') + '><strong>' + dayNumber(iso) +
      '</strong><span class="ops-calendar-count">' + (count ? count + ' รายการ' : '') + '</span></button>';
  }
  return html + '</div></div>';
}

function yearOverview(state, ctx) {
  const year = Number(state.date.slice(0, 4));
  const monthNames = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  return '<div class="ops-year-grid">' + monthNames.map((name, index) => {
    const month = String(index + 1).padStart(2, '0');
    const prefix = year + '-' + month;
    const count = arr(state, 'tasks').filter((task) => (task.date || '').startsWith(prefix) || (task.dueDate || '').startsWith(prefix)).length +
      arr(state, 'events').filter((event) => (event.date || '').startsWith(prefix)).length;
    return '<button type="button" class="button ghost ops-month-button" data-action="ops-open-month" data-date="' +
      esc(ctx, prefix + '-01') + '"><strong>' + name + '</strong><span class="muted">' + count + ' รายการ</span></button>';
  }).join('') + '</div>';
}

function scheduleItems(state, date) {
  const tasks = arr(state, 'tasks').filter((task) => task.date === date || task.dueDate === date);
  const taskItems = tasks.map((task) => {
    const block = arr(state, 'blocks').find((item) => item.taskId === task.id && item.date === date);
    const isPlanned = task.date === date || Boolean(block);
    return {
      kind: isPlanned ? 'งาน' : 'เส้นตายงาน',
      title: task.title,
      time: block?.time || (task.date === date ? task.time : ''),
      duration: block?.duration || (task.date === date ? task.duration : 0),
      task,
    };
  });
  const extraBlocks = arr(state, 'blocks').filter((block) => block.date === date && (!block.taskId || !taskById(state, block.taskId))).map((block) => ({
    kind: 'ช่วงเวลา',
    title: block.title,
    time: block.time,
    duration: block.duration,
    task: null,
  }));
  const events = arr(state, 'events').filter((event) => event.date === date).map((event) => ({
    kind: 'นัดหมาย',
    title: event.title,
    time: event.time,
    duration: event.duration,
    task: null,
  }));
  const bills = arr(state, 'bills').filter((bill) => bill.dueDate === date && !bill.paid).map((bill) => ({
    kind: 'บิลถึงกำหนด',
    title: bill.title,
    time: '',
    duration: 0,
    bill,
  }));
  return taskItems.concat(extraBlocks, events, bills).sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
}

function agendaRows(state, ctx, items) {
  if (!items.length) return '<div class="empty"><p>วันนี้ยังไม่มีรายการ</p><p class="muted">เลือกวันอื่นหรือเพิ่มงานด้วยตัวเอง</p></div>';
  return '<div class="ops-agenda">' + items.map((item) => {
    const title = esc(ctx, item.title || 'ไม่มีชื่อ');
    const titleHtml = item.task
      ? '<button type="button" class="ops-agenda-title" data-action="ops-edit-task" ' + idAttr(ctx, item.task.id) + '>' + title + '</button>'
      : '<strong class="ops-overflow">' + title + '</strong>';
    const duration = item.duration ? ' · ' + item.duration + ' นาที' : '';
    const billAction = item.bill
      ? '<button type="button" class="button ghost" data-action="bill-toggle" ' + idAttr(ctx, item.bill.id) + ' aria-label="ชำระบิล ' + title + '">ทำเครื่องหมายว่าจ่ายแล้ว</button>'
      : '';
    return '<div class="ops-agenda-row"><time class="ops-agenda-time muted">' + esc(ctx, item.time || 'ตลอดวัน') + '</time>' +
      '<div class="ops-agenda-copy">' + titleHtml + '<small class="muted">' + esc(ctx, item.kind + duration) + '</small></div>' +
      '<div class="ops-agenda-actions">' + (item.task ? '<span class="pill">' + (item.task.status === 'done' ? 'เสร็จแล้ว' : 'ยังไม่เสร็จ') + '</span>' : '') + billAction + '</div></div>';
  }).join('') + '</div>';
}

function planAgenda(state, ctx, date) {
  const items = scheduleItems(state, date).filter((item) => !item.task || scopeMatch(item.task, state.scope));
  const capacity = items.reduce((total, item) => total + (Number(item.duration) || 0), 0);
  const percent = Math.min(100, Math.round((capacity / 480) * 100));
  return '<section class="card ops-stacked"><div class="card-head"><div><h2>กำหนดการวันที่ ' +
    dateText(ctx, date) + '</h2><p class="muted">รายการงาน นัดหมาย และกำหนดชำระจากข้อมูลเดิม</p></div>' +
    actionButton(ctx, 'ops-open-rescue', 'ทบทวนงานที่เลื่อน', 'ghost', { html: rescueCandidates(state).length ? '' : 'disabled' }, 'rotate-ccw') +
    '</div><div class="ops-progress"><div class="row"><strong>เวลาที่จัดไว้</strong><span class="muted">' + capacity +
    ' / 480 นาที</span></div><div class="progress" role="progressbar" aria-label="เวลาที่จัดไว้" aria-valuemin="0" aria-valuemax="480" aria-valuenow="' +
    Math.min(480, capacity) + '"><span style="width:' + percent + '%"></span></div></div>' +
    agendaRows(state, ctx, items) + '</section>';
}

function priorityPanel(state, ctx) {
  const selected = arr(state, 'tasks').filter((task) => task.priority).slice(0, 3);
  const content = selected.length
    ? '<div class="ops-priority-list">' + selected.map((task) => '<div class="ops-priority-item"><span class="pill">สำคัญ</span><button type="button" class="ops-task-title" data-action="ops-edit-task" ' + idAttr(ctx, task.id) + '>' + esc(ctx, task.title) + '</button></div>').join('') + '</div>'
    : '<div class="empty"><p>ยังไม่ได้เลือกงานสำคัญ</p><p class="muted">เลือกจากรายละเอียดงานเพื่อเก็บไว้ในรายการนี้</p></div>';
  return '<section class="card ops-stacked"><div class="card-head"><div><h2>งานสำคัญที่เลือก</h2><p class="muted">ลำดับนี้มาจากการเลือกของคุณ</p></div></div>' + content + '</section>';
}

function renderPlan(state, ctx) {
  const view = ['year', 'month', 'week'].includes(state.planView) ? state.planView : 'week';
  const title = view === 'year' ? 'แผนตลอดปี' : view === 'month' ? 'แผนรายเดือน' : 'แผนรายสัปดาห์';
  const description = 'จัดงาน นัดหมาย และกำลังที่มี โดยใช้รายการเดิมของคุณ';
  const actions = actionButton(ctx, 'date-prev', 'ก่อนหน้า', 'ghost', {}, 'chevron-left') +
    actionButton(ctx, 'date-today', 'วันนี้', 'ghost', {}) +
    actionButton(ctx, 'date-next', 'ถัดไป', 'ghost', {}, 'chevron-right');
  const views = ['week', 'month', 'year'].map((id) =>
    '<button type="button" class="button ' + (view === id ? 'primary' : 'ghost') + '" data-action="ops-set-plan-view" data-view="' + id + '" aria-pressed="' + (view === id) + '">' +
      (id === 'week' ? 'สัปดาห์' : id === 'month' ? 'เดือน' : 'ปี') + '</button>',
  ).join('');
  const scopes = ['all', 'work', 'life'].map((id) =>
    '<button type="button" class="button ' + ((state.scope || 'all') === id ? 'primary' : 'ghost') + '" data-action="ops-set-scope" data-scope="' + id + '" aria-pressed="' + ((state.scope || 'all') === id) + '">' +
      (id === 'all' ? 'ทุกด้าน' : id === 'work' ? 'งาน' : 'ชีวิต') + '</button>',
  ).join('');
  let calendar;
  if (view === 'year') calendar = yearOverview(state, ctx);
  else if (view === 'month') {
    const parts = state.date.split('-').map(Number);
    calendar = monthCells(state, ctx, parts[0], parts[1]);
  } else calendar = weekStrip(state, ctx);
  const daySection = view === 'year' ? '' : planAgenda(state, ctx, state.date);
  return OPS_STYLES +
    '<div class="ops-page ops-plan" data-ops-route="plan">' +
      header(ctx, title, description, actions) +
      '<section class="card ops-stacked"><div class="ops-toolbar" role="group" aria-label="ช่วงเวลา">' + views + '</div>' +
        '<div class="ops-toolbar" role="group" aria-label="ขอบเขตงาน">' + scopes + '</div>' +
        '<div class="card-head"><div><h2>' + dateText(ctx, state.date, view === 'year' ? 'year' : view === 'month' ? 'month' : 'short') + '</h2><p class="muted">เลือกวันเพื่อเปิดกำหนดการของวันนั้น</p></div></div>' + calendar +
      '</section>' +
      (view === 'year' ? '<section class="card"><div class="card-head"><div><h2>ทิศทางปีนี้</h2><p class="muted">เป้าหมายที่บันทึกไว้</p></div></div><div class="stack">' + arr(state, 'goals').map((goal) => '<div class="list-row"><div><strong>' + esc(ctx, goal.title) + '</strong><p class="muted">' + esc(ctx, goal.current) + ' / ' + esc(ctx, goal.target) + ' ' + esc(ctx, goal.unit || '') + '</p></div><span class="badge">' + dateText(ctx, goal.dueDate) + '</span></div>').join('') + '</div></section>' : '') +
      '<div class="ops-priority-section">' + (view === 'week' ? priorityPanel(state, ctx) : '<section class="card"><div class="card-head"><div><h2>งานในช่วงนี้</h2><p class="muted">งานสำคัญและกำหนดส่งยังคงใช้รายการเดิม</p></div></div><div class="stack">' + taskRows(state, ctx, arr(state, 'tasks').filter((task) => task.priority || task.dueDate === state.date).slice(0, 5)) + '</div></section>') +
        '<section class="card ops-stacked"><div class="card-head"><div><h2>กิจวัตร</h2><p class="muted">ทำเครื่องหมายสำหรับวันที่เลือก</p></div></div>' +
          (arr(state, 'habits').length ? arr(state, 'habits').map((habit) => {
            const checked = arr({ checks: habit.checks }, 'checks').includes(state.date);
            return '<div class="list-row"><span>' + esc(ctx, habit.title) + '</span><button type="button" class="button ' + (checked ? 'primary' : 'ghost') + '" data-action="habit-toggle" ' + idAttr(ctx, habit.id) + ' aria-pressed="' + checked + '">' + (checked ? 'ทำแล้ว' : 'ทำวันนี้') + '</button></div>';
          }).join('') : '<div class="empty"><p>ยังไม่มีกิจวัตรที่บันทึกไว้</p></div>') +
        '</section></div>' +
      daySection +
    '</div>';
}

function projectProgress(state, project) {
  const tasks = arr(state, 'tasks').filter((task) => task.projectId === project.id);
  const done = tasks.filter((task) => task.status === 'done').length;
  return { total: tasks.length, done, percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0, tasks };
}

function openProjectCreate(state, ctx) {
  const goals = arr(state, 'goals').filter((goal) => goal.domain === 'work');
  const body = '<div class="ops-stacked"><p class="muted">สร้างโครงการใหม่หนึ่งรายการเพื่อรวมงานที่เกี่ยวข้อง</p>' +
    '<div class="ops-field-grid">' +
      formField(ctx, 'ชื่อโครงการ', 'title', '', 'text', 'required maxlength="160"') +
      formSelect(ctx, 'เป้าหมายที่เชื่อมโยง', 'goalId', '', goals) +
      '<label class="ops-field ops-form-note"><span>คำอธิบาย (ไม่บังคับ)</span><textarea name="description" rows="3" maxlength="2000" class="ops-search"></textarea></label>' +
    '</div></div>';
  ctx.openDialog({
    title: 'เพิ่มโครงการ',
    body,
    submitLabel: 'ตรวจทานโครงการ',
    onSubmit: (formData) => {
      const title = fieldValue(formData, 'title').trim();
      const description = fieldValue(formData, 'description').trim();
      const requestedGoalId = fieldValue(formData, 'goalId');
      const goal = goals.find((item) => item.id === requestedGoalId) || null;
      if (!title || (requestedGoalId && !goal)) {
        ctx.notify('กรุณาตรวจสอบชื่อโครงการและเป้าหมาย');
        return false;
      }
      ctx.confirm({
        title: 'ยืนยันการสร้างโครงการ',
        body: '<dl><div><dt>ชื่อโครงการ</dt><dd>' + esc(ctx, title) + '</dd></div>' +
          '<div><dt>คำอธิบาย</dt><dd>' + esc(ctx, description || 'ไม่มีคำอธิบาย') + '</dd></div>' +
          '<div><dt>เป้าหมาย</dt><dd>' + esc(ctx, goal ? goal.title : 'ไม่เชื่อมโยงเป้าหมาย') + '</dd></div></dl>' +
          '<p class="muted">เพิ่มโครงการนี้เป็นรายการใหม่หนึ่งรายการ</p>',
        onConfirm: () => {
          ctx.update((nextState) => {
            if (!Array.isArray(nextState.projects)) nextState.projects = [];
            nextState.projects.push({
              id: createId('project'),
              title,
              description,
              goalId: goal?.id || null,
            });
          });
          ctx.notify('เพิ่มโครงการแล้ว');
        },
      });
    },
  });
}

function renderProjects(state, ctx) {
  const projects = arr(state, 'projects');
  const cards = projects.length
    ? projects.map((project) => {
        const progress = projectProgress(state, project);
        const goal = goalById(state, project.goalId);
        return '<button type="button" class="card ops-project-row" data-action="ops-open-project" data-project-id="' + esc(ctx, project.id) + '">' +
          '<div class="ops-stacked"><strong class="ops-overflow">' + esc(ctx, project.title) + '</strong><span class="muted">' + esc(ctx, project.description || '') + '</span>' +
          '<span class="muted">' + (goal ? 'เป้าหมาย ' + esc(ctx, goal.title) : 'ยังไม่เชื่อมเป้าหมาย') + '</span>' +
          '<div class="ops-progress"><div class="row"><span>งาน ' + progress.done + ' / ' + progress.total + ' เสร็จแล้ว</span><span class="muted">' + progress.percent + '%</span></div><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress.percent + '"><span style="width:' + progress.percent + '%"></span></div></div></div>' +
          '<span aria-hidden="true">' + icon(ctx, 'chevron-right', 18) + '</span></button>';
      }).join('')
    : '<div class="empty"><p>ยังไม่มีโครงการ</p><p class="muted">รายการโครงการที่เชื่อมอยู่จะแสดงที่นี่</p></div>';
  const actions = actionButton(ctx, 'ops-open-project-create', 'เพิ่มโครงการ', 'primary', {}, 'plus');
  return OPS_STYLES + '<div class="ops-page ops-projects" data-ops-route="projects">' +
    header(ctx, 'โครงการ', 'ติดตามงานและเป้าหมายที่เชื่อมกัน', actions) +
    '<section class="card"><div class="card-head"><div><h2>รายการโครงการ</h2><p class="muted">' + projects.length + ' โครงการ</p></div></div><div class="stack">' + cards + '</div></section>' +
    '</div>';
}

function renderProjectDetail(state, ctx) {
  const project = projectById(state, state.projectId);
  if (!project) {
    return OPS_STYLES + '<div class="ops-page ops-project-detail" data-ops-route="project-detail">' +
      header(ctx, 'รายละเอียดโครงการ', 'เลือกโครงการจากรายการ', actionButton(ctx, 'navigate', 'กลับไปโครงการ', 'ghost', { html: 'data-route="projects"' }, 'arrow-left')) +
      '<section class="card empty"><p>ไม่พบโครงการที่เลือก</p><div class="ops-empty-actions">' + actionButton(ctx, 'navigate', 'ดูโครงการ', 'primary', { html: 'data-route="projects"' }, 'folder-kanban') + '</div></section></div>';
  }
  const ui = uiState(state);
  const summary = projectProgress(state, project);
  const goal = goalById(state, project.goalId);
  const open = summary.tasks.filter((task) => task.status !== 'done');
  const done = summary.tasks.filter((task) => task.status === 'done');
  const layoutButtons = ['list', 'board'].map((layout) =>
    '<button type="button" class="button ' + (ui.projectLayout === layout ? 'primary' : 'ghost') + '" data-action="ops-set-project-layout" data-layout="' + layout + '" aria-pressed="' + (ui.projectLayout === layout) + '">' + (layout === 'list' ? 'รายการ' : 'กระดาน') + '</button>',
  ).join('');
  const listBody = '<section class="card" data-project-view="list"' + (ui.projectLayout === 'list' ? '' : ' hidden') + '><div class="card-head"><div><h2>งานในโครงการ</h2><p class="muted">' + summary.total + ' รายการ</p></div></div><div class="stack">' + (summary.total ? taskRows(state, ctx, summary.tasks) : '<div class="empty"><p>ยังไม่มีงานที่เชื่อมกับโครงการนี้</p></div>') + '</div></section>';
  const boardBody = '<div class="ops-project-board" data-project-view="board"' + (ui.projectLayout === 'board' ? '' : ' hidden') + '><section class="card ops-board-column"><div class="card-head"><h2>ยังไม่เสร็จ</h2><span class="muted">' + open.length + '</span></div><div class="stack">' + (open.length ? taskRows(state, ctx, open) : '<div class="empty"><p>ไม่มีงานที่ยังไม่เสร็จ</p></div>') + '</div></section>' +
      '<section class="card ops-board-column"><div class="card-head"><h2>เสร็จแล้ว</h2><span class="muted">' + done.length + '</span></div><div class="stack">' + (done.length ? taskRows(state, ctx, done) : '<div class="empty"><p>ยังไม่มีงานที่เสร็จ</p></div>') + '</div></section></div>';
  const addTask = actionButton(ctx, 'ops-capture-project-task', 'เพิ่มงานในโครงการ', 'primary', { html: 'data-project-id="' + esc(ctx, project.id) + (goal ? '" data-goal-id="' + esc(ctx, goal.id) : '') + '"' }, 'plus');
  return OPS_STYLES + '<div class="ops-page ops-project-detail" data-ops-route="project-detail">' +
    header(ctx, project.title, project.description || 'รายละเอียดงานและความคืบหน้า', addTask + actionButton(ctx, 'navigate', 'กลับไปโครงการ', 'ghost', { html: 'data-route="projects"' }, 'arrow-left')) +
    '<section class="card ops-stacked"><div class="ops-toolbar" role="group" aria-label="รูปแบบการดูงาน">' + layoutButtons + '</div>' +
      '<div class="ops-project-row"><div><p class="muted">เป้าหมายที่เชื่อมโยง</p><strong>' + esc(ctx, goal ? goal.title : 'ยังไม่เชื่อมเป้าหมาย') + '</strong></div><div class="ops-progress"><span class="muted">ความคืบหน้าของงานในโครงการ</span><span>' + summary.done + ' / ' + summary.total + ' งาน · ' + summary.percent + '%</span><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + summary.percent + '"><span style="width:' + summary.percent + '%"></span></div></div></div></section>' +
      listBody + boardBody + '</div>';
}

function workGoal(state) {
  return arr(state, 'goals').find((goal) => goal.id === 'goal-work') ||
    arr(state, 'goals').find((goal) => goal.domain === 'work' && ['บาท', 'THB'].includes(goal.unit));
}

function openSaleDialog(state, ctx) {
  const goal = workGoal(state);
  if (!goal) {
    ctx.notify('ยังไม่มีเป้าหมายรายได้สำหรับเชื่อมรายการ');
    return;
  }
  const body = '<div class="ops-stacked"><p class="muted">บันทึกรายการขายหนึ่งรายการและเชื่อมกับเป้าหมายรายได้</p>' +
    '<div class="ops-field-grid">' +
      formField(ctx, 'ชื่อรายการ', 'title', '', 'text', 'required maxlength="120"') +
      formField(ctx, 'จำนวนเงิน (บาท)', 'value', '', 'number', 'min="0.01" step="0.01" required') +
      formField(ctx, 'วันที่รับรายได้', 'date', state.date, 'date', 'required') +
      formSelect(ctx, 'เป้าหมายรายได้', 'goalId', goal.id, [goal]) +
    '</div></div>';
  ctx.openDialog({
    title: 'เพิ่มรายการขาย',
    body,
    submitLabel: 'ตรวจทานรายการ',
    onSubmit: (formData) => {
      const title = fieldValue(formData, 'title').trim();
      const value = Number(fieldValue(formData, 'value'));
      const date = fieldValue(formData, 'date') || state.date;
      const goalId = fieldValue(formData, 'goalId') || goal.id;
      const linkedGoal = goalById(state, goalId);
      if (!title || !Number.isFinite(value) || value <= 0 || !linkedGoal) {
        ctx.notify('กรุณากรอกชื่อรายการ จำนวนเงิน และเป้าหมายให้ถูกต้อง');
        return;
      }
      const nextValue = Number(linkedGoal.current || 0) + value;
      ctx.confirm({
        title: 'ยืนยันรายการขาย',
        body: '<ul><li>รายการ: ' + esc(ctx, title) + '</li><li>จำนวนเงิน: ' + moneyText(ctx, value) +
          '</li><li>วันที่: ' + dateText(ctx, date) + '</li><li>เป้าหมาย ' + esc(ctx, linkedGoal.title) +
          ': ' + moneyText(ctx, linkedGoal.current) + ' → ' + moneyText(ctx, nextValue) + '</li></ul>' +
          '<p class="muted">บันทึกเป็นรายการเป้าหมาย ไม่สร้างรายการซ้ำในบัญชีการเงิน</p>',
        onConfirm: () => {
          ctx.update((nextState) => {
            if (!Array.isArray(nextState.entries)) nextState.entries = [];
            nextState.entries.push({ id: createId('entry'), title, goalId, value, date });
            const target = goalById(nextState, goalId);
            if (target) target.current = Number(target.current || 0) + value;
          });
          ctx.notify('บันทึกรายการขายและปรับเป้าหมายแล้ว');
        },
      });
    },
  });
}

function renderSales(state, ctx) {
  const entries = arr(state, 'entries').slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const goal = workGoal(state);
  const monthKey = (state.date || '').slice(0, 7);
  const monthlyEntries = entries.filter((entry) => (entry.date || '').slice(0, 7) === monthKey);
  const monthlyTotal = monthlyEntries.reduce((total, entry) => total + Number(entry.value || 0), 0);
  const progress = goal ? Math.min(100, Math.round((Number(goal.current || 0) / Math.max(1, Number(goal.target || 1))) * 100)) : 0;
  const addButton = actionButton(ctx, 'ops-open-sale', 'เพิ่มรายการขาย', 'primary', {}, 'plus');
  const entryList = entries.length
    ? '<div class="stack">' + entries.map((entry) => {
        const linkedGoal = goalById(state, entry.goalId);
        return '<div class="list-row ops-entry-row"><div class="ops-stacked"><strong>' + esc(ctx, entry.title || 'รายการขาย') + '</strong><span class="muted">' + dateText(ctx, entry.date) + (linkedGoal ? ' · เป้าหมาย ' + esc(ctx, linkedGoal.title) : '') + '</span></div><strong>' + moneyText(ctx, entry.value) + '</strong></div>';
      }).join('') + '</div>'
    : '<div class="empty"><p>ยังไม่มีรายการขายที่บันทึกไว้</p><p class="muted">เพิ่มรายการเมื่อได้รับรายได้เพื่อปรับความคืบหน้าเป้าหมาย</p></div>';
  return OPS_STYLES + '<div class="ops-page ops-sales" data-ops-route="sales">' +
    header(ctx, 'ยอดขายและรายการ', 'บันทึกรายการรับรายได้ที่เชื่อมกับเป้าหมายงาน', addButton) +
    '<div class="metric-grid"><section class="metric"><span class="muted">รายการเดือนนี้</span><strong>' + monthlyEntries.length + ' รายการ</strong><span class="muted">' + dateText(ctx, state.date, 'month') + '</span></section>' +
      '<section class="metric"><span class="muted">ยอดที่บันทึกเดือนนี้</span><strong>' + moneyText(ctx, monthlyTotal) + '</strong><span class="muted">รวมจากรายการเป้าหมาย</span></section>' +
      '<section class="metric"><span class="muted">เป้าหมายรายได้</span><strong>' + (goal ? moneyText(ctx, goal.current) + ' / ' + moneyText(ctx, goal.target) : 'ยังไม่มีเป้าหมาย') + '</strong><span class="muted">' + (goal ? esc(ctx, goal.title) : 'เชื่อมเป้าหมายก่อนบันทึกรายการ') + '</span>' +
        (goal ? '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><span style="width:' + progress + '%"></span></div>' : '') +
      '</section></div>' +
    '<section class="card"><div class="card-head"><div><h2>รายการรายได้</h2><p class="muted">รายการที่เชื่อมกับเป้าหมายรายได้</p></div></div>' + entryList + '</section>' +
    '</div>';
}

function setPlanView(state, ctx, view) {
  if (!['week', 'month', 'year'].includes(view)) return;
  ctx.update((nextState) => {
    nextState.planView = view;
  });
}

export function renderOperations(route, ctx) {
  const state = ctx.state;
  const rawRoute = String(route || '').replace(/^\/+|\/+$/g, '');
  const parts = rawRoute.split('/');
  const key = parts[parts.length - 1];
  if (key === 'inbox') return renderInbox(state, ctx);
  if (key === 'tasks') return renderTasks(state, ctx);
  if (key === 'plan') return renderPlan(state, ctx);
  if (key === 'projects') return renderProjects(state, ctx);
  if (key === 'project-detail' || (parts.length > 2 && parts[parts.length - 2] === 'projects')) return renderProjectDetail(state, ctx);
  if (key === 'sales') return renderSales(state, ctx);
  return null;
}

export function handleOperations(action, el, ctx) {
  const state = ctx.state;
  const rawAction = String(action || '');
  const ui = uiState(state);
  if (['date-prev', 'date-next', 'date-today'].includes(rawAction) && el?.closest?.('[data-ops-route="plan"]')) {
    if (rawAction === 'date-today') {
      ctx.update((nextState) => { nextState.date = SAMPLE_DATE; });
    } else {
      const direction = rawAction === 'date-prev' ? -1 : 1;
      ctx.update((nextState) => {
        if (nextState.planView === 'year') nextState.date = shiftYear(nextState.date, direction);
        else if (nextState.planView === 'month') nextState.date = shiftMonth(nextState.date, direction);
        else nextState.date = ctx.offsetDate(nextState.date, direction * 7);
      });
    }
    return true;
  }
  if (rawAction === 'change:ops-task-search') {
    ui.taskQuery = String(el && el.value || '').trim();
    applyTaskFilters(el?.closest('[data-ops-route="tasks"]'), state, ui);
    return true;
  }
  if (rawAction === 'ops-set-task-view') {
    const view = el?.dataset?.view;
    if (!taskViews.some((item) => item.id === view)) return true;
    ctx.update((nextState) => { nextState.taskFilter = view; });
    return true;
  }
  if (rawAction === 'ops-set-task-domain') {
    ui.taskDomain = el?.dataset?.domain || 'all';
    const root = el?.closest('[data-ops-route="tasks"]');
    if (root) {
      root.querySelectorAll('[data-action="ops-set-task-domain"]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.domain === ui.taskDomain));
      });
      applyTaskFilters(root, state, ui);
    }
    return true;
  }
  if (rawAction === 'ops-set-task-timing') {
    ui.taskTiming = el?.dataset?.timing || 'all';
    const root = el?.closest('[data-ops-route="tasks"]');
    if (root) {
      root.querySelectorAll('[data-action="ops-set-task-timing"]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.timing === ui.taskTiming));
      });
      applyTaskFilters(root, state, ui);
    }
    return true;
  }
  if (rawAction === 'ops-edit-task') {
    openTaskEditor(state, ctx, taskById(state, el?.dataset?.id));
    return true;
  }
  if (rawAction === 'ops-plan-inbox') {
    openPlanInboxTask(state, ctx, taskById(state, el?.dataset?.id));
    return true;
  }
  if (rawAction === 'ops-timeblock-task') {
    openTimeBlock(state, ctx, taskById(state, el?.dataset?.id));
    return true;
  }
  if (rawAction === 'ops-open-rescue') {
    openRescue(state, ctx);
    return true;
  }
  if (rawAction === 'ops-set-plan-view') {
    setPlanView(state, ctx, el?.dataset?.view);
    return true;
  }
  if (rawAction === 'ops-set-scope') {
    const scope = el?.dataset?.scope;
    if (['all', 'work', 'life'].includes(scope)) ctx.update((nextState) => { nextState.scope = scope; });
    return true;
  }
  if (rawAction === 'ops-open-month') {
    const date = el?.dataset?.date;
    if (date) ctx.update((nextState) => { nextState.date = date; nextState.planView = 'month'; });
    return true;
  }
  if (rawAction === 'ops-open-project') {
    const projectId = el?.dataset?.projectId;
    if (projectId && projectById(state, projectId)) {
      ctx.update((nextState) => { nextState.projectId = projectId; });
      ctx.navigate('project-detail');
    }
    return true;
  }
  if (rawAction === 'ops-open-project-create') {
    openProjectCreate(state, ctx);
    return true;
  }
  if (rawAction === 'ops-capture-project-task') {
    const projectId = el?.dataset?.projectId;
    const project = projectById(state, projectId);
    if (project && typeof ctx.capture === 'function') {
      ctx.capture('task', { projectId: project.id, goalId: project.goalId || '' });
    }
    return true;
  }
  if (rawAction === 'ops-set-project-layout') {
    const layout = el?.dataset?.layout;
    if (layout === 'list' || layout === 'board') {
      ui.projectLayout = layout;
      if (el?.closest('[data-ops-route="project-detail"]')) {
        const root = el.closest('[data-ops-route="project-detail"]');
        root.querySelectorAll('[data-action="ops-set-project-layout"]').forEach((button) => {
          button.setAttribute('aria-pressed', String(button.dataset.layout === layout));
          button.classList.toggle('primary', button.dataset.layout === layout);
          button.classList.toggle('ghost', button.dataset.layout !== layout);
        });
        root.querySelectorAll('[data-project-view]').forEach((panel) => {
          panel.hidden = panel.dataset.projectView !== layout;
        });
      }
    }
    return true;
  }
  if (rawAction === 'ops-open-sale') {
    openSaleDialog(state, ctx);
    return true;
  }
  return false;
}

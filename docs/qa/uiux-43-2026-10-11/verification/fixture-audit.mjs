import { readFile, writeFile } from 'node:fs/promises';
import { createClient } from '@supabase/supabase-js';

const root = 'docs/qa/uiux-43-2026-10-11/verification/';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname)) throw new Error('Local QA only');
const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const tables = ['tasks', 'goals', 'projects', 'habits', 'habit_completions', 'calendar_events', 'time_blocks', 'weekly_reviews', 'finance_transactions', 'user_feedback'];
const mode = process.argv[2] || 'audit';
if (!['audit', 'cleanup'].includes(mode)) throw new Error('Unsupported QA operation');
const results = [];
for (const filename of ['fixture.json', 'fixture-th.json']) {
  const fixture = JSON.parse(await readFile(root + filename, 'utf8'));
  if (fixture.createdBy !== 'registration UI' || !/^uiux-43-\d+@kemtit\.test$/.test(fixture.email)) throw new Error('Fixture identity rejected');
  const listed = await admin.auth.admin.listUsers({ perPage: 1000 });
  if (listed.error) throw listed.error;
  const user = listed.data.users.find(u => u.email === fixture.email);
  const id = user?.id || fixture.userId;
  if (!id) throw new Error('Exact QA identity missing');
  const counts = {};
  for (const table of tables) {
    const read = await admin.from(table).select('id', { count: 'exact', head: true }).eq('user_id', id);
    if (read.error) throw read.error;
    counts[table] = read.count;
  }
  let canonical;
  if (mode === 'audit' && filename === 'fixture.json') {
    const read = await admin.from('tasks').select('id,title,planned_date,due_date').eq('user_id', id).eq('title', 'QA43 canonical confirmation tomorrow');
    if (read.error) throw read.error;
    const blocks = await admin.from('time_blocks').select('task_id').eq('user_id', id);
    if (blocks.error) throw blocks.error;
    canonical = { confirmedTaskCount: read.data.length, date: read.data[0]?.planned_date, dueDate: read.data[0]?.due_date, blockUsesOriginalTask: blocks.data.every(b => fixture.tasks.some(t => t.id === b.task_id)) };
    if (counts.tasks !== 13 || counts.calendar_events !== 1 || counts.time_blocks !== 1 || counts.goals !== 1 || counts.projects !== 1 || counts.user_feedback !== 0 || canonical.confirmedTaskCount !== 1 || canonical.dueDate !== '2026-10-12') throw new Error('QA canonical readback failed');
  }
  if (mode === 'audit' && filename === 'fixture-th.json' && ['tasks','goals','projects','habits'].some(t => counts[t] !== 0)) throw new Error('Onboarding inserted unconfirmed data');
  if (mode === 'cleanup') {
    if (user) {
      const deleted = await admin.auth.admin.deleteUser(id);
      if (deleted.error) throw deleted.error;
    }
    for (const table of tables) {
      const read = await admin.from(table).select('id', { count: 'exact', head: true }).eq('user_id', id);
      if (read.error || read.count !== 0) throw new Error('QA cleanup readback failed: ' + table);
    }
    const read = await admin.auth.admin.getUserById(id);
    if (read.data.user) throw new Error('QA account still exists');
    fixture.userId = id;
    fixture.cleanup = 'complete';
    await writeFile(root + filename, JSON.stringify(fixture, null, 2));
  }
  results.push({ fixture: filename, beforeCounts: counts, canonical, cleanup: mode === 'cleanup' ? 'account absent; all ten tables have zero rows for exact user ID' : 'pending' });
}
await writeFile(root + 'fixture-' + mode + '-result.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results));

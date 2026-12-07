import { readFile, writeFile } from 'node:fs/promises';
import { createClient } from '@supabase/supabase-js';

const path = 'docs/qa/uiux-43-2026-10-11/verification/fixture.json';
const fixture = JSON.parse(await readFile(path, 'utf8'));
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname)) throw new Error('Local fixture only');
if (fixture.createdBy !== 'registration UI' || !/^uiux-43-\d+@kemtit\.test$/.test(fixture.email)) throw new Error('Fixture identity rejected');
const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const { data: { users }, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
if (error) throw error;
const user = users.find(u => u.email === fixture.email);
if (!user) throw new Error('Exact disposable account missing');
fixture.userId = user.id;
const checked = async (query) => { const {data, error} = await query; if(error) throw error; return data; };
if (process.argv[2] === 'cleanup') {
  const result = await admin.auth.admin.deleteUser(user.id);
  if (result.error) throw result.error;
  fixture.cleanup = 'complete';
  await writeFile(path, JSON.stringify(fixture, null, 2));
  console.log('Exact disposable QA account removed');
} else if (!fixture.seeded) {
  const goals = await checked(admin.from('goals').select('id').eq('user_id', user.id));
  const projects = await checked(admin.from('projects').select('id').eq('user_id', user.id));
  fixture.goals = goals.map(g=>g.id);
  fixture.projects = projects.map(p=>p.id);
  fixture.tasks = await checked(admin.from('tasks').insert(Array.from({length:12}, (_,i)=>({
    user_id:user.id, title: i===0 ? 'QA43 งานทดสอบข้อความไทยยาวเพื่อดูการตัดบรรทัดและปุ่มดำเนินการ Long readable title' : i===1 ? 'QA43 '+ 'LongUnbrokenTitle'.repeat(7) : `QA43 Task ${i+1}`,
    domain:i%2?'health':'work', status:'planned', priority:i===0?'high':'normal',
    due_date:'2026-10-11', planned_date:i<5?'2026-10-11':null,
    goal_id:goals[0]?.id, project_id:projects[0]?.id, estimated_minutes:30, data_origin:'USER'
  }))).select('id'));
  fixture.events = await checked(admin.from('calendar_events').insert({user_id:user.id,title:'QA43 Calendar event',event_date:'2026-10-11',all_day:false,start_time:'09:00',end_time:'09:30',blocks_time:true}).select('id'));
  fixture.blocks = await checked(admin.from('time_blocks').insert({user_id:user.id,title:'QA43 Scheduled work',task_id:fixture.tasks[0].id,start_at:'2026-10-11T03:00:00Z',end_at:'2026-10-11T03:30:00Z'}).select('id'));
  fixture.habits = await checked(admin.from('habits').insert({user_id:user.id,title:'QA43 Read daily',domain:'health',cadence:'daily',target_per_week:7,data_origin:'USER'}).select('id'));
  fixture.seeded = true;
  await writeFile(path, JSON.stringify(fixture,null,2));
  console.log('Disposable local QA fixture: 12 tasks, 1 event, 1 block, 1 habit; existing UI goal/project linked');
} else { console.log('Fixture already seeded; no duplicate writes'); }

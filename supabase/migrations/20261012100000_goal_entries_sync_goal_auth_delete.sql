-- Auth Admin deletion cascades goal_entries under supabase_auth_admin, which
-- cannot read or write public tables as an invoker. Keep the aggregate trigger
-- narrowly scoped to the goal and owner carried by the affected row.
create or replace function public.goal_entries_sync_goal()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog
as $$
declare
  v_goal_id uuid;
  v_user_id uuid;
begin
  if tg_op = 'DELETE' then
    v_goal_id := old.goal_id;
    v_user_id := old.user_id;
  else
    v_goal_id := new.goal_id;
    v_user_id := new.user_id;
  end if;

  update public.goals as goal
  set current_value = greatest(
    0,
    coalesce(
      (
        select sum(entry.amount)
        from public.goal_entries as entry
        where entry.goal_id = v_goal_id
          and entry.user_id = v_user_id
      ),
      0
    )
  )
  where goal.id = v_goal_id
    and goal.user_id = v_user_id
    and goal.goal_kind = 'metric';

  return null;
end
$$;

alter function public.goal_entries_sync_goal() owner to postgres;
revoke all on function public.goal_entries_sync_goal()
  from public, anon, authenticated, service_role;

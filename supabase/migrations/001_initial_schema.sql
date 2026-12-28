-- FELIX Phase 1 schema. Run in Supabase SQL Editor or via Supabase migrations.
-- RLS ensures authenticated users can access only their own records.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null check (char_length(content) between 1 and 20000),
  created_at timestamptz not null default now()
);

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(content) <= 10000),
  category text not null default 'general',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed', 'cancelled')),
  due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.device_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_label text not null,
  paired_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

create index if not exists conversations_user_updated_idx on public.conversations(user_id, updated_at desc);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id, created_at);
create index if not exists memories_user_created_idx on public.memories(user_id, created_at desc);
create index if not exists tasks_user_status_idx on public.tasks(user_id, status);

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.memories enable row level security;
alter table public.tasks enable row level security;
alter table public.device_sessions enable row level security;
alter table public.activity_logs enable row level security;

create policy "profiles_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "conversations_select_own" on public.conversations for select to authenticated using (auth.uid() = user_id);
create policy "conversations_insert_own" on public.conversations for insert to authenticated with check (auth.uid() = user_id);
create policy "conversations_update_own" on public.conversations for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "conversations_delete_own" on public.conversations for delete to authenticated using (auth.uid() = user_id);

create policy "messages_select_own" on public.messages for select to authenticated using (auth.uid() = user_id);
create policy "messages_insert_own" on public.messages for insert to authenticated with check (auth.uid() = user_id);
create policy "messages_delete_own" on public.messages for delete to authenticated using (auth.uid() = user_id);

create policy "memories_select_own" on public.memories for select to authenticated using (auth.uid() = user_id);
create policy "memories_insert_own" on public.memories for insert to authenticated with check (auth.uid() = user_id);
create policy "memories_update_own" on public.memories for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "memories_delete_own" on public.memories for delete to authenticated using (auth.uid() = user_id);

create policy "tasks_select_own" on public.tasks for select to authenticated using (auth.uid() = user_id);
create policy "tasks_insert_own" on public.tasks for insert to authenticated with check (auth.uid() = user_id);
create policy "tasks_update_own" on public.tasks for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "tasks_delete_own" on public.tasks for delete to authenticated using (auth.uid() = user_id);

create policy "device_sessions_select_own" on public.device_sessions for select to authenticated using (auth.uid() = user_id);
create policy "device_sessions_insert_own" on public.device_sessions for insert to authenticated with check (auth.uid() = user_id);
create policy "device_sessions_update_own" on public.device_sessions for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "activity_logs_select_own" on public.activity_logs for select to authenticated using (auth.uid() = user_id);
create policy "activity_logs_insert_own" on public.activity_logs for insert to authenticated with check (auth.uid() = user_id);

-- Create a profile row automatically when a new auth user registers.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

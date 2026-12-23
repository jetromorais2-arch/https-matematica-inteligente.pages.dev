create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kind text not null check (char_length(kind) between 1 and 80),
  title text not null check (char_length(title) between 1 and 200),
  content text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.materials enable row level security;
create policy "users read own materials" on public.materials for select using (auth.uid() = user_id);
create policy "users insert own materials" on public.materials for insert with check (auth.uid() = user_id);
create policy "users update own materials" on public.materials for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users delete own materials" on public.materials for delete using (auth.uid() = user_id);
create index if not exists materials_user_created_idx on public.materials(user_id, created_at desc);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists materials_set_updated_at on public.materials;
create trigger materials_set_updated_at before update on public.materials for each row execute procedure public.set_updated_at();

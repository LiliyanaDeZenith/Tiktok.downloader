create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  display_name text not null default '',
  bio varchar(500) not null default '',
  location text not null default '',
  avatar_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_length check (char_length(username) between 3 and 20),
  constraint profiles_username_format check (username ~ '^[a-zA-Z0-9_]+$'),
  constraint profiles_bio_length check (char_length(bio) <= 500),
  constraint profiles_location_length check (char_length(location) <= 120)
);

create unique index if not exists profiles_username_lower_idx on public.profiles (lower(username));

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  participant_a uuid not null references public.profiles(id) on delete cascade,
  participant_b uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint conversations_distinct_participants check (participant_a <> participant_b),
  constraint conversations_canonical_participants check (participant_a < participant_b),
  constraint conversations_unique_pair unique (participant_a, participant_b)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text,
  media_path text,
  media_type text,
  created_at timestamptz not null default now(),
  constraint messages_content_required check (
    (body is not null and char_length(btrim(body)) between 1 and 5000)
    or media_path is not null
  ),
  constraint messages_media_pair check (
    (media_path is null and media_type is null)
    or (media_path is not null and media_type in ('image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime'))
  ),
  constraint messages_media_path_length check (media_path is null or char_length(media_path) <= 500)
);

create index if not exists messages_conversation_created_idx on public.messages (conversation_id, created_at desc);
create index if not exists conversations_participant_a_idx on public.conversations (participant_a, created_at desc);
create index if not exists conversations_participant_b_idx on public.conversations (participant_b, created_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base_name text;
  final_name text;
begin
  base_name := lower(regexp_replace(coalesce(new.raw_user_meta_data ->> 'username', 'member'), '[^a-zA-Z0-9_]', '', 'g'));
  base_name := left(base_name, 13);
  if char_length(base_name) < 3 then
    base_name := 'member';
  end if;
  final_name := base_name;
  if exists (select 1 from public.profiles where lower(username) = final_name) then
    final_name := left(base_name, 13) || '_' || left(replace(new.id::text, '-', ''), 6);
  end if;
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    final_name,
    left(coalesce(new.raw_user_meta_data ->> 'display_name', final_name), 80)
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

create or replace function public.is_chat_participant(target_conversation uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.conversations c
    where c.id = target_conversation
      and auth.uid() in (c.participant_a, c.participant_b)
  );
$$;

create or replace function public.can_access_chat_media(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when split_part(object_name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then public.is_chat_participant(split_part(object_name, '/', 1)::uuid)
    else false
  end;
$$;

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Authenticated users can view profiles" on public.profiles;
create policy "Authenticated users can view profiles"
on public.profiles for select to authenticated
using (true);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());

drop policy if exists "Participants can view conversations" on public.conversations;
create policy "Participants can view conversations"
on public.conversations for select to authenticated
using (auth.uid() in (participant_a, participant_b));

drop policy if exists "Users can start conversations" on public.conversations;
create policy "Users can start conversations"
on public.conversations for insert to authenticated
with check (
  auth.uid() in (participant_a, participant_b)
  and exists (select 1 from public.profiles p where p.id in (participant_a, participant_b))
);

drop policy if exists "Participants can read messages" on public.messages;
create policy "Participants can read messages"
on public.messages for select to authenticated
using (public.is_chat_participant(conversation_id));

drop policy if exists "Participants can send messages as themselves" on public.messages;
create policy "Participants can send messages as themselves"
on public.messages for insert to authenticated
with check (
  sender_id = auth.uid()
  and public.is_chat_participant(conversation_id)
);

grant select, update on public.profiles to authenticated;
grant select, insert on public.conversations to authenticated;
grant select, insert on public.messages to authenticated;

revoke all on function public.is_chat_participant(uuid) from public, anon;
grant execute on function public.is_chat_participant(uuid) to authenticated;
revoke all on function public.can_access_chat_media(text) from public, anon;
grant execute on function public.can_access_chat_media(text) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chat-media',
  'chat-media',
  false,
  52428800,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Participants can view chat media" on storage.objects;
create policy "Participants can view chat media"
on storage.objects for select to authenticated
using (
  bucket_id = 'chat-media'
  and public.can_access_chat_media(name)
);

drop policy if exists "Participants can upload their own chat media" on storage.objects;
create policy "Participants can upload their own chat media"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'chat-media'
  and public.can_access_chat_media(name)
  and (storage.foldername(name))[2] = auth.uid()::text
);

drop policy if exists "Users can delete their own chat media" on storage.objects;
create policy "Users can delete their own chat media"
on storage.objects for delete to authenticated
using (
  bucket_id = 'chat-media'
  and public.can_access_chat_media(name)
  and (storage.foldername(name))[2] = auth.uid()::text
);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end;
$$;

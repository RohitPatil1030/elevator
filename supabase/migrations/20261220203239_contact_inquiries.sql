create extension if not exists pgcrypto;

create table public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  email text not null check (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}$'),
  phone text not null check (char_length(trim(phone)) between 7 and 30),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;
revoke all on public.contact_inquiries from anon, authenticated;
grant insert on public.contact_inquiries to anon;

create policy "Visitors can submit contact enquiries"
  on public.contact_inquiries for insert to anon
  with check (true);

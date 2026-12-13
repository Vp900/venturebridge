-- VentureBridge Real Production PostgreSQL Schema for Supabase
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New Query

-- 1. Profiles (linked to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  role text not null check (role in ('pitcher', 'investor', 'business', 'admin')) default 'pitcher',
  status text not null check (status in ('active', 'suspended')) default 'active',
  bio text default '',
  location text default 'Lucknow, UP',
  industry text default 'SaaS & AI',
  avatar text default '',
  company_name text default '',
  company_logo text default '',
  website text default '',
  verified text[] default array['email'],
  plan text not null check (plan in ('free', 'monthly', 'yearly')) default 'free',
  ticket_min bigint default 500000,
  ticket_max bigint default 5000000,
  created_at timestamptz default now()
);

-- 2. Categories
create table if not exists public.categories (
  id text primary key,
  name text not null,
  description text default ''
);

insert into public.categories (id, name, description) values
  ('cat-fintech', 'FinTech', 'Payments, lending infrastructure, wealth & compliance tools'),
  ('cat-agritech', 'AgriTech', 'Farm supply chain, precision farming & cold storage'),
  ('cat-healthtech', 'HealthTech', 'Diagnostics, clinics, telemedicine & care workflows'),
  ('cat-edtech', 'EdTech', 'Skill development, vernacular learning & enterprise training'),
  ('cat-cleantech', 'CleanTech', 'EV mobility, solar, waste management & energy'),
  ('cat-saas', 'SaaS & AI', 'B2B automation, analytics & AI workflow products'),
  ('cat-logistics', 'Logistics', 'Fleet operations, warehousing & last-mile delivery'),
  ('cat-d2c', 'D2C & Retail', 'Consumer brands, commerce & retail tech')
on conflict (id) do nothing;

-- 3. Startup Ideas
create table if not exists public.ideas (
  id text primary key,
  pitcher_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  summary text not null,
  problem text default '',
  solution text default '',
  detailed_description text default '',
  industry text not null,
  stage text default 'Idea',
  startup_status text default 'Active',
  funding_required bigint default 0,
  equity_offered numeric default 0,
  use_of_funds text default '',
  location text default 'India',
  status text not null check (status in ('draft', 'published', 'interested', 'matched', 'archived')) default 'published',
  bookmarks text[] default '{}',
  interested_investors text[] default '{}',
  interested_businesses text[] default '{}',
  image_url text default '',
  created_at timestamptz default now()
);

-- 4. Business Requirements
create table if not exists public.requirements (
  id text primary key,
  business_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  industry text not null,
  budget text default '',
  timeline text default '',
  location text default 'India',
  status text not null check (status in ('open', 'in_discussion', 'closed')) default 'open',
  extra text default '',
  created_at timestamptz default now()
);

-- 5. Connections
create table if not exists public.connections (
  id text primary key,
  from_id uuid references public.profiles(id) on delete cascade,
  to_id uuid references public.profiles(id) on delete cascade,
  idea_id text,
  status text not null check (status in ('pending', 'accepted', 'declined')) default 'pending',
  created_at timestamptz default now()
);

-- 6. Conversations & Messages
create table if not exists public.conversations (
  id text primary key,
  title text not null,
  participant_ids text[] not null,
  idea_id text,
  is_group boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id text primary key,
  conversation_id text references public.conversations(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete cascade,
  text text not null,
  created_at timestamptz default now()
);

-- 7. Notifications
create table if not exists public.notifications (
  id text primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  type text default 'system',
  read boolean default false,
  created_at timestamptz default now()
);

-- 8. Reports
create table if not exists public.reports (
  id text primary key,
  reporter_id uuid references public.profiles(id) on delete set null,
  target_type text not null,
  target_id text not null,
  reason text not null,
  status text not null check (status in ('open', 'resolved')) default 'open',
  created_at timestamptz default now()
);

-- 9. Contact Us Inquiries (Public Form Submissions)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  role text default 'General Inquiry',
  subject text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.ideas enable row level security;
alter table public.requirements enable row level security;
alter table public.connections enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.contact_messages enable row level security;

-- Public Read Policies for Marketplace Discovery
create policy "Public read profiles" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Public read categories" on public.categories for select using (true);
create policy "Public read published ideas" on public.ideas for select using (true);
create policy "Authenticated manage ideas" on public.ideas for all using (auth.role() = 'authenticated');

create policy "Public read requirements" on public.requirements for select using (true);
create policy "Authenticated manage requirements" on public.requirements for all using (auth.role() = 'authenticated');

create policy "Authenticated manage connections" on public.connections for all using (auth.role() = 'authenticated');
create policy "Authenticated manage conversations" on public.conversations for all using (auth.role() = 'authenticated');
create policy "Authenticated manage messages" on public.messages for all using (auth.role() = 'authenticated');
create policy "Authenticated manage notifications" on public.notifications for all using (auth.role() = 'authenticated');
create policy "Authenticated manage reports" on public.reports for all using (auth.role() = 'authenticated');

-- Anyone can submit the Contact Us form
grant insert on public.contact_messages to anon, authenticated;
drop policy if exists "Anyone can submit contact inquiry" on public.contact_messages;
create policy "Anyone can submit contact inquiry" on public.contact_messages for insert to anon, authenticated with check (true);
drop policy if exists "Admins read contact inquiries" on public.contact_messages;
create policy "Admins read contact inquiries" on public.contact_messages for select to authenticated using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Auto-create profile when a user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, role, location, industry)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'pitcher'),
    coalesce(new.raw_user_meta_data->>'location', 'Lucknow, UP'),
    coalesce(new.raw_user_meta_data->>'industry', 'SaaS & AI')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

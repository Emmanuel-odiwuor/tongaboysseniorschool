create type public.school_role as enum ('Super Admin', 'Principal', 'Teacher', 'Parent', 'Student', 'Alumni', 'Staff');

create table public.school_accounts (
  id text primary key default gen_random_uuid()::text,
  contact text not null unique,
  name text not null,
  detail text not null default '',
  status text not null default 'Pending' check (status in ('Pending', 'Approved')),
  password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant all on public.school_accounts to service_role;
alter table public.school_accounts enable row level security;

create table public.school_account_roles (
  account_id text not null references public.school_accounts(id) on delete cascade,
  role public.school_role not null,
  primary key (account_id, role)
);
grant all on public.school_account_roles to service_role;
alter table public.school_account_roles enable row level security;

create table public.school_sessions (
  token_hash text primary key,
  account_id text not null references public.school_accounts(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
grant all on public.school_sessions to service_role;
alter table public.school_sessions enable row level security;
create index school_sessions_account_id_idx on public.school_sessions(account_id);

create table public.school_records (
  id text primary key default gen_random_uuid()::text,
  collection text not null,
  value jsonb not null default '{}'::jsonb,
  created_by text references public.school_accounts(id) on delete set null,
  idempotency_key text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (collection, idempotency_key)
);
grant select on public.school_records to anon;
grant all on public.school_records to service_role;
alter table public.school_records enable row level security;
create policy "Visitors can read school news and announcements"
on public.school_records for select to anon
using (collection = 'tonga_items' and value->>'kind' in ('News', 'Announcement'));
create index school_records_collection_created_at_idx on public.school_records(collection, created_at desc);
create index school_records_created_by_idx on public.school_records(created_by);

create table public.news_summaries (
  id text primary key default 'latest',
  source_hash text not null,
  summary text not null,
  model text not null,
  generated_at timestamptz not null default now()
);
grant select on public.news_summaries to anon;
grant all on public.news_summaries to service_role;
alter table public.news_summaries enable row level security;
create policy "Visitors can read the latest news summary"
on public.news_summaries for select to anon using (id = 'latest');

insert into public.school_accounts (id, contact, name, detail, status, password_hash)
values ('admin', 'admin', 'School Admin', 'All school', 'Approved', 'pbkdf2_sha256$210000$pFFGuZ36u+Yseawq97B67w==$Q1GxxtPY5R58EbWMGpYzpMYnATglnOo6N5+ue3mwgiI=');
insert into public.school_account_roles (account_id, role) values ('admin', 'Super Admin');

insert into public.school_records (id, collection, value, created_by) values
('news-grade-10', 'tonga_items', jsonb_build_object('kind','News','title','Grade 10 places for learners joining after KJSEA','description','Tonga Boys Senior School receives Grade 10 learners after the Kenya Junior School Education Assessment. Families can contact the school office for guidance on reporting.','date','2026-01-01','by','Tonga Boys Senior School','tag','Admissions'), 'admin'),
('news-school-app', 'tonga_items', jsonb_build_object('kind','News','title','The Tonga Boys Senior School App is here','description','Students, teachers, parents, staff and alumni can now follow fees, results, homework, school news and activities in one place, even without internet.','date','2026-01-01','by','Tonga Boys Senior School','tag','School App'), 'admin'),
('news-senior-school', 'tonga_items', jsonb_build_object('kind','News','title','From Secondary School to Senior School','description','Formerly Tonga Boys Secondary School, the school now serves Grade 10 to Grade 12 learners under Competency Based Education.','date','2026-01-01','by','Tonga Boys Senior School','tag','Senior School'), 'admin');
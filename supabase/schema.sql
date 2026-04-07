-- Waitlist
create table waitlist (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  company_size text,
  current_tool text,
  created_at timestamptz default now()
);

-- Companies
create table companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

-- Positions
create table positions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id),
  title text not null,
  department text,
  status text default 'open',
  opened_at timestamptz default now(),
  closed_at timestamptz,
  created_at timestamptz default now()
);

-- Candidates
create table candidates (
  id uuid primary key default gen_random_uuid(),
  position_id uuid references positions(id),
  company_id uuid references companies(id),
  name text not null,
  email text,
  source text not null,
  stage text default 'applied',
  notes text,
  applied_at timestamptz default now(),
  stage_changed_at timestamptz default now(),
  hired_at timestamptz,
  rejected_at timestamptz,
  created_at timestamptz default now()
);

-- Stage History (for time-in-stage analytics)
create table stage_history (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid references candidates(id),
  stage text not null,
  entered_at timestamptz default now(),
  exited_at timestamptz
);

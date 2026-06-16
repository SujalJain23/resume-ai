-- Resume AI - Supabase Database Schema (Idempotent)
-- Run this in Supabase SQL Editor. Can be run multiple times safely.

-- Create profiles table (extends auth.users)
create table if not exists profiles (
  id uuid references auth.users on delete cascade,
  email text unique,
  full_name text,
  phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (id)
);

-- Create subscriptions table
create table if not exists subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  plan text not null check (plan in ('free', 'starter', 'pro')),
  status text not null check (status in ('active', 'expired', 'cancelled')),
  credits integer default 0 not null,
  starts_at timestamp with time zone,
  ends_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id)
);

-- Create payments table
create table if not exists payments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  plan text not null,
  amount integer not null,
  currency text default 'INR' not null,
  status text not null check (status in ('pending', 'success', 'failed')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  credits_added integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create resumes table
create table if not exists resumes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  company_id text not null,
  company_name text not null,
  job_description text,
  original_resume text,
  generated_resume text not null,
  ats_score integer,
  ats_analysis jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create company templates table (for web search cache)
create table if not exists company_templates (
  id uuid default gen_random_uuid() primary key,
  company_id text unique not null,
  name text not null,
  industry text,
  format text,
  preferred_sections text[] default '{}',
  keywords text[] default '{}',
  tips text[] default '{}',
  search_data jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create job applications tracker
create table if not exists job_applications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  company_name text not null,
  job_title text not null,
  job_url text,
  job_description text,
  location text,
  salary text,
  status text not null check (status in ('wishlist', 'applied', 'interview', 'offer', 'rejected')),
  resume_id uuid references resumes(id) on delete set null,
  cover_letter_id uuid,
  applied_date date,
  follow_up_date date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table if exists profiles enable row level security;
alter table if exists subscriptions enable row level security;
alter table if exists payments enable row level security;
alter table if exists resumes enable row level security;
alter table if exists company_templates enable row level security;
alter table if exists job_applications enable row level security;

-- Drop existing policies if they exist (to make script idempotent)
drop policy if exists "Users can view own profile" on profiles;
drop policy if exists "Users can update own profile" on profiles;
drop policy if exists "Users can view own subscriptions" on subscriptions;
drop policy if exists "Users can insert own subscriptions" on subscriptions;
drop policy if exists "Users can update own subscriptions" on subscriptions;
drop policy if exists "Users can view own payments" on payments;
drop policy if exists "Users can insert own payments" on payments;
drop policy if exists "Users can view own resumes" on resumes;
drop policy if exists "Users can insert own resumes" on resumes;
drop policy if exists "Users can delete own resumes" on resumes;
drop policy if exists "Anyone can view company templates" on company_templates;
drop policy if exists "Users can view own job applications" on job_applications;
drop policy if exists "Users can insert own job applications" on job_applications;
drop policy if exists "Users can update own job applications" on job_applications;
drop policy if exists "Users can delete own job applications" on job_applications;

-- Create policies
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Users can view own subscriptions" on subscriptions for select using (auth.uid() = user_id);
create policy "Users can insert own subscriptions" on subscriptions for insert with check (auth.uid() = user_id);
create policy "Users can update own subscriptions" on subscriptions for update using (auth.uid() = user_id);

create policy "Users can view own payments" on payments for select using (auth.uid() = user_id);
create policy "Users can insert own payments" on payments for insert with check (auth.uid() = user_id);

create policy "Users can view own resumes" on resumes for select using (auth.uid() = user_id);
create policy "Users can insert own resumes" on resumes for insert with check (auth.uid() = user_id);
create policy "Users can delete own resumes" on resumes for delete using (auth.uid() = user_id);

create policy "Anyone can view company templates" on company_templates for select using (true);

create policy "Users can view own job applications" on job_applications for select using (auth.uid() = user_id);
create policy "Users can insert own job applications" on job_applications for insert with check (auth.uid() = user_id);
create policy "Users can update own job applications" on job_applications for update using (auth.uid() = user_id);
create policy "Users can delete own job applications" on job_applications for delete using (auth.uid() = user_id);

-- Create function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name;
  
  insert into public.subscriptions (user_id, plan, status, credits)
  values (new.id, 'free', 'active', 1)
  on conflict (user_id) do nothing;
  
  return new;
end;
$$ language plpgsql security definer;

-- Drop trigger if exists, then create
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Create indexes for performance
create index if not exists subscriptions_user_id_idx on subscriptions(user_id);
create index if not exists payments_user_id_idx on payments(user_id);
create index if not exists resumes_user_id_idx on resumes(user_id);
create index if not exists company_templates_company_id_idx on company_templates(company_id);
create index if not exists job_applications_user_id_idx on job_applications(user_id);
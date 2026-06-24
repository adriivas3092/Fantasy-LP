-- FANTASY LIGA PROMERICA COSTA RICA
-- SQL Schema Migration Script for Supabase PostgreSQL Database

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. PLAYERS TABLE
create table public.players (
    id uuid default gen_random_uuid() primary key,
    name varchar(255) not null,
    full_name varchar(255) not null,
    team varchar(100) not null,
    position varchar(10) not null check (position in ('POR', 'DEF', 'MED', 'DEL')),
    price numeric(4,1) not null,
    points integer default 0,
    form numeric(3,1) default 0.0,
    selected_pct numeric(4,1) default 0.0,
    status varchar(50) default 'available' check (status in ('available', 'injured', 'suspended', 'doubtful')),
    chance_of_playing integer default 100,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

comment on table public.players is 'Stores professional Liga Promerica players data.';

-- 2. USER PROFILES TABLE (Syncs with Supabase Auth)
create table public.profiles (
    id uuid references auth.users on delete cascade primary key,
    team_name varchar(255) default 'Pura Vida F.C.' not null,
    provincia varchar(100) default 'San José' not null,
    total_points integer default 0,
    bank numeric(4,1) default 100.0,
    transfers_left integer default 2,
    level integer default 1,
    xp integer default 0,
    updated_at timestamp with time zone
);

comment on table public.profiles is 'Stores user profile metadata and fantasy states.';

-- 3. USER LINEUPS (Current active team per manager)
create table public.user_lineups (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references public.profiles(id) on delete cascade not null,
    formation varchar(10) default '4-4-2' not null,
    captain_id uuid references public.players(id),
    vice_captain_id uuid references public.players(id),
    -- Starters
    por_1 uuid references public.players(id),
    def_1 uuid references public.players(id),
    def_2 uuid references public.players(id),
    def_3 uuid references public.players(id),
    def_4 uuid references public.players(id),
    def_5 uuid references public.players(id),
    med_1 uuid references public.players(id),
    med_2 uuid references public.players(id),
    med_3 uuid references public.players(id),
    med_4 uuid references public.players(id),
    med_5 uuid references public.players(id),
    del_1 uuid references public.players(id),
    del_2 uuid references public.players(id),
    del_3 uuid references public.players(id),
    -- Substitutes
    sub_por uuid references public.players(id),
    sub_def uuid references public.players(id),
    sub_med uuid references public.players(id),
    sub_del uuid references public.players(id),
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. PRIVATE LEAGUES TABLE
create table public.private_leagues (
    id uuid default gen_random_uuid() primary key,
    name varchar(255) not null,
    code varchar(100) unique not null,
    creator_id uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. LEAGUE MEMBERS TABLE
create table public.league_members (
    id uuid default gen_random_uuid() primary key,
    league_id uuid references public.private_leagues(id) on delete cascade not null,
    user_id uuid references public.profiles(id) on delete cascade not null,
    joined_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(league_id, user_id)
);

-- 6. MATCHES TABLE
create table public.matches (
    id uuid default gen_random_uuid() primary key,
    home_team varchar(100) not null,
    away_team varchar(100) not null,
    home_score integer default 0,
    away_score integer default 0,
    status varchar(50) default 'scheduled' check (status in ('scheduled', 'live', 'finished')),
    minute integer default 0,
    matchday integer not null,
    date_text varchar(100) not null
);

-- ROW LEVEL SECURITY (RLS) POLICIES
alter table public.players enable row level security;
alter table public.profiles enable row level security;
alter table public.user_lineups enable row level security;
alter table public.private_leagues enable row level security;
alter table public.league_members enable row level security;
alter table public.matches enable row level security;

-- Read policies (Publicly readable)
create policy "Players are viewable by everyone" on public.players for select using (true);
create policy "Matches are viewable by everyone" on public.matches for select using (true);
create policy "Leagues are viewable by members" on public.private_leagues for select using (true);

-- User profiles edit policies
create policy "Users can view all profiles" on public.profiles for select using (true);
create policy "Users can edit their own profile" on public.profiles for update using (auth.uid() = id);

-- Lineup policies
create policy "Users can view all lineups" on public.user_lineups for select using (true);
create policy "Users can edit their own lineup" on public.user_lineups for all using (auth.uid() = user_id);

-- TRIGGER FOR SYNCING AUTH.USERS WITH PUBLIC.PROFILES
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, team_name, provincia, total_points, bank, transfers_left, level, xp)
  values (new.id, 'Equipo Promerica', 'San José', 0, 100.0, 2, 1, 0);
  
  -- Create an empty starting lineup
  insert into public.user_lineups (user_id)
  values (new.id);
  
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- SEED DATA EXAMPLE FOR PLAYERS (Insert some default values)
insert into public.players (name, full_name, team, position, price, points, form, selected_pct)
values 
('E. Alvarado', 'Esteban Alvarado', 'Saprissa', 'POR', 5.5, 78, 6.4, 28.4),
('L. Moreira', 'Leonel Moreira', 'Alajuelense', 'POR', 5.3, 72, 5.2, 22.1),
('K. Briceño', 'Kevin Briceño', 'Cartaginés', 'POR', 4.5, 65, 5.8, 15.2),
('K. Waston', 'Kendall Waston', 'Saprissa', 'DEF', 6.2, 84, 7.2, 35.8),
('Y. Román', 'Yurguin Román', 'San Carlos', 'DEF', 4.8, 68, 6.2, 18.2),
('Y. Molina', 'Yeison Molina', 'Guanacasteca', 'DEF', 4.4, 57, 5.0, 12.1),
('M. Torres', 'Mariano Torres', 'Saprissa', 'MED', 9.5, 112, 8.4, 42.6),
('C. Borges', 'Celso Borges', 'Alajuelense', 'MED', 8.8, 95, 6.8, 31.2),
('C. Yanis', 'César Yanis', 'San Carlos', 'MED', 7.0, 88, 7.4, 22.8),
('M. Hernández', 'Marcel Hernández', 'Herediano', 'DEL', 9.8, 124, 9.2, 48.9),
('M. Ureña', 'Marco Ureña', 'Cartaginés', 'DEL', 7.8, 86, 6.8, 24.1),
('A. Rojas', 'Andy Rojas', 'Herediano', 'DEL', 7.5, 80, 6.2, 20.3);

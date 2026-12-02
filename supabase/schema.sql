-- CultivApp: tablas y permisos. Pegar completo en Supabase > SQL Editor > Run.

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null,
  name text not null,
  role text not null check (role in ('docente', 'estudiante')),
  created_at timestamptz default now()
);

create table guides (
  id uuid primary key default gen_random_uuid(),
  crop text not null,
  title text not null,
  steps jsonb not null default '[]',
  tasks jsonb not null default '[]',
  questions jsonb not null default '[]',
  created_at timestamptz default now()
);

create table progress (
  user_id uuid references profiles on delete cascade,
  guide_id uuid references guides on delete cascade,
  tasks jsonb not null default '[]',
  score int,
  total int,
  done boolean not null default false,
  updated_at timestamptz default now(),
  primary key (user_id, guide_id)
);

create table doubts (
  id uuid primary key,
  user_id uuid references profiles on delete cascade,
  guide_id uuid references guides on delete set null,
  text text not null,
  answer text,
  created_at timestamptz default now(),
  answered_at timestamptz
);

create function is_teacher() returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'docente') $$;

alter table profiles enable row level security;
alter table guides enable row level security;
alter table progress enable row level security;
alter table doubts enable row level security;

-- perfiles: cada quien ve el suyo; el docente ve todos y es el único que crea estudiantes
-- (aunque alguien se registre por su cuenta, sin perfil no puede leer ni escribir nada)
create policy "perfil: ver" on profiles for select to authenticated using (id = auth.uid() or is_teacher());
create policy "perfil: docente crea estudiante" on profiles for insert to authenticated with check (is_teacher() and role = 'estudiante');

-- guías: leen quienes tienen perfil, solo el docente escribe
create policy "guias: ver" on guides for select to authenticated using (exists (select 1 from profiles where id = auth.uid()));
create policy "guias: docente escribe" on guides for all to authenticated using (is_teacher()) with check (is_teacher());

-- avance: cada estudiante el suyo; el docente ve todo
create policy "avance: ver" on progress for select to authenticated using (user_id = auth.uid() or is_teacher());
create policy "avance: crear" on progress for insert to authenticated with check (user_id = auth.uid());
create policy "avance: actualizar" on progress for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- dudas: el estudiante pregunta y ve las suyas; el docente ve todas y responde
create policy "dudas: ver" on doubts for select to authenticated using (user_id = auth.uid() or is_teacher());
create policy "dudas: preguntar" on doubts for insert to authenticated with check (user_id = auth.uid());
create policy "dudas: responder" on doubts for update to authenticated using (is_teacher()) with check (is_teacher());

-- el docente puede borrar estudiantes (perfil), su avance y sus dudas
create policy "perfil: docente borra" on profiles for delete to authenticated using (is_teacher() and role = 'estudiante');
create policy "avance: docente borra" on progress for delete to authenticated using (is_teacher());
create policy "dudas: docente borra" on doubts for delete to authenticated using (is_teacher());

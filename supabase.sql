create table knm_scores(id bigint generated always as identity primary key,
  name text not null check(length(name) between 1 and 20),
  score int not null check(score between 0 and 10000000), day date not null default current_date);
alter table knm_scores enable row level security;
create policy baca on knm_scores for select using (true);
create policy kirim on knm_scores for insert with check (true);
grant select, insert on knm_scores to anon;
-- backup: tabel tertutup, hanya bisa diakses dengan kode rahasia lewat fungsi
create table knm_backup(code text primary key, data jsonb not null);
alter table knm_backup enable row level security;
create function knm_save(p_code text, p_data jsonb) returns void language sql security definer set search_path=public as $$
  insert into knm_backup select p_code,p_data where length(p_code)>=12 and pg_column_size(p_data)<200000
  on conflict(code) do update set data=excluded.data $$;
create function knm_load(p_code text) returns jsonb language sql security definer set search_path=public as $$
  select data from knm_backup where code=p_code $$;
grant execute on function knm_save, knm_load to anon;

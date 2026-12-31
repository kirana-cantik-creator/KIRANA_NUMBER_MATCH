create table knm_profile(user_id uuid primary key default auth.uid() references auth.users on delete cascade, data jsonb not null);
alter table knm_profile enable row level security;
create policy milik on knm_profile for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
grant select, insert, update on knm_profile to authenticated;
create table knm_events(id bigint generated always as identity primary key, title text not null, starts date not null, ends date not null, goal int not null, reward int not null);
alter table knm_events enable row level security;
create policy baca on knm_events for select using (true);
grant select on knm_events to anon, authenticated;
-- contoh event
insert into knm_events(title,starts,ends,goal,reward) values ('Pesta Awal Tahun','2027-01-01','2027-01-31',100,150);

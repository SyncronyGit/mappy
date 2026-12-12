-- Only a short-lived room code is shared. Each seat has its own random secret,
-- separate from the player's leaderboard credentials. No raw guesses are stored.
create schema mapsy_duels;
revoke all on schema mapsy_duels from public, anon, authenticated;

create table mapsy_duels.rooms (
  code text primary key,
  keys uuid[] not null,
  names text[] not null,
  seen timestamptz[] not null,
  expires timestamptz not null,
  playlist int[] not null default '{}',
  seconds int not null default 25,
  deck int[] not null default '{}',
  opens timestamptz,
  locked boolean[] not null default '{null,null}',
  results jsonb not null default '[]',
  forfeited int
);
create index duel_expiry on mapsy_duels.rooms (expires);
alter table mapsy_duels.rooms enable row level security;

-- Zero-based IDs in [...geographyBank, ...historyBank]. Covered by the bank
-- parity test. New banks should get their own versioned RPC for old clients.
create table mapsy_duels.questions (
  id int primary key,
  chapter int not null,
  aliases text[],
  kind text,
  x float8,
  y float8
);
alter table mapsy_duels.questions enable row level security;
insert into mapsy_duels.questions (id, chapter, aliases, kind, x, y) values
  (0, 1, '{alluvial,alluvialsoil}', 'soil', null, null),
  (1, 1, '{black,blacksoil,regur}', 'soil', null, null),
  (2, 1, '{redandyellow,redandyellowsoil}', 'soil', null, null),
  (3, 1, '{laterite,lateritesoil}', 'soil', null, null),
  (4, 1, '{arid,aridsoil,desertsoil}', 'soil', null, null),
  (5, 1, '{forestandmountainous,forestsoil,mountainsoil,forestandmountainsoil}', 'soil', null, null),
  (6, 3, null, null, 140.76, 97.20),
  (7, 3, null, null, 169.74, 131.80),
  (8, 3, null, null, 206.64, 152.40),
  (9, 3, null, null, 154.44, 261.60),
  (10, 3, null, null, 121.50, 323.40),
  (11, 3, null, null, 303.66, 329.40),
  (12, 3, null, null, 221.58, 428.40),
  (13, 3, null, null, 168.12, 454.80),
  (14, 4, '{rice}', 'crop', null, null),
  (15, 4, '{wheat}', 'crop', null, null),
  (16, 4, '{sugarcane}', 'crop', null, null),
  (17, 4, '{tea}', 'crop', null, null),
  (18, 4, '{coffee}', 'crop', null, null),
  (19, 4, '{rubber}', 'crop', null, null),
  (20, 4, '{cotton}', 'crop', null, null),
  (21, 4, '{jute}', 'crop', null, null),
  (22, 5, '{mayurbhanj}', 'ironoremine', null, null),
  (23, 5, '{durg}', 'ironoremine', null, null),
  (24, 5, '{bailadila}', 'ironoremine', null, null),
  (25, 5, '{bellary,ballari}', 'ironoremine', null, null),
  (26, 5, '{kudremukh}', 'ironoremine', null, null),
  (27, 5, '{raniganj}', 'coalmine', null, null),
  (28, 5, '{bokaro}', 'coalmine', null, null),
  (29, 5, '{talcher}', 'coalmine', null, null),
  (30, 5, '{neyveli}', 'coalmine', null, null),
  (31, 5, '{digboi}', 'oilfield', null, null),
  (32, 5, '{naharkatia,naharkatiya}', 'oilfield', null, null),
  (33, 5, '{mumbaihigh,bombayhigh}', 'oilfield', null, null),
  (34, 5, '{bassien,bassein}', 'oilfield', null, null),
  (35, 5, '{kalol}', 'oilfield', null, null),
  (36, 5, '{ankleshwar,ankaleshwar}', 'oilfield', null, null),
  (37, 5, null, null, 510.12, 216.20),
  (38, 5, null, null, 282.78, 278.00),
  (39, 5, null, null, 224.10, 385.00),
  (40, 5, null, null, 205.38, 196.80),
  (41, 5, null, null, 114.30, 335.20),
  (42, 5, null, null, 101.88, 363.40),
  (43, 5, null, null, 237.06, 508.80),
  (44, 6, null, null, 105.84, 378.40),
  (45, 6, null, null, 159.48, 305.60),
  (46, 6, null, null, 104.94, 336.60),
  (47, 6, null, null, 239.94, 231.00),
  (48, 6, null, null, 179.28, 539.60),
  (49, 6, null, null, 365.40, 290.20),
  (50, 6, null, null, 344.70, 286.60),
  (51, 6, null, null, 345.60, 304.00),
  (52, 6, null, null, 259.02, 336.40),
  (53, 6, null, null, 173.88, 456.40),
  (54, 6, null, null, 199.08, 526.60),
  (55, 6, null, null, 186.30, 188.00),
  (56, 6, null, null, 102.24, 295.60),
  (57, 6, null, null, 105.66, 377.60),
  (58, 6, null, null, 121.32, 388.20),
  (59, 6, null, null, 204.84, 411.00),
  (60, 6, null, null, 191.88, 503.00),
  (61, 6, null, null, 238.50, 500.20),
  (62, 6, null, null, 177.84, 588.80),
  (63, 7, null, null, 57.96, 299.40),
  (64, 7, null, null, 105.12, 381.00),
  (65, 7, null, null, 122.40, 451.80),
  (66, 7, null, null, 140.76, 501.60),
  (67, 7, null, null, 166.50, 560.60),
  (68, 7, null, null, 201.60, 584.80),
  (69, 7, null, null, 239.40, 498.20),
  (70, 7, null, null, 293.22, 406.20),
  (71, 7, null, null, 354.06, 354.60),
  (72, 7, null, null, 379.08, 319.40),
  (73, 7, null, null, 140.40, 125.80),
  (74, 7, null, null, 181.80, 188.80),
  (75, 7, null, null, 105.66, 378.20),
  (76, 7, null, null, 237.06, 500.20),
  (77, 7, null, null, 386.10, 307.00),
  (78, 7, null, null, 205.74, 415.20),
  (79, 8, '{calcutta,kolkata}', 'congresssessionvenue', null, null),
  (80, 8, '{nagpur}', 'congresssessionvenue', null, null),
  (81, 8, '{madras,chennai}', 'congresssessionvenue', null, null),
  (82, 9, '{kheda,kaira}', 'nationalistmovementcentre', null, null),
  (83, 9, '{ahmedabad,ahmadabad}', 'nationalistmovementcentre', null, null),
  (84, 9, '{champaran}', 'nationalistmovementcentre', null, null),
  (85, 9, '{amritsar}', 'nationalistmovementcentre', null, null),
  (86, 9, '{dandi}', 'nationalistmovementcentre', null, null),
  (87, 9, '{chaurichaura,chaurichauragorakhpur}', 'nationalistmovementcentre', null, null);

-- Match solo pin tolerance (10 + 9 SVG units) and one-edit spelling allowance.
create function mapsy_duels.correct(q mapsy_duels.questions, data jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  guess text;
  candidate text;
  pos int;
begin
  if q.aliases is null then
    if jsonb_typeof(data->'x') is distinct from 'number'
       or jsonb_typeof(data->'y') is distinct from 'number' then return false; end if;
    return point((data->>'x')::float8, (data->>'y')::float8) <-> point(q.x, q.y) <= 19;
  end if;
  guess := regexp_replace(lower(data->>'guess'), '[^a-z0-9]', '', 'g');
  if guess is null or guess = '' then return false; end if;
  foreach candidate in array q.aliases loop
    if guess in (candidate, candidate || q.kind) then return true; end if;
    if length(candidate) >= 6 and abs(length(guess)-length(candidate)) <= 1 then
      pos := 1;
      while pos <= least(length(candidate),length(guess))
            and substr(guess,pos,1) = substr(candidate,pos,1) loop
        pos := pos + 1;
      end loop;
      if substr(guess, pos + (length(guess) >= length(candidate))::int) =
         substr(candidate, pos + (length(guess) <= length(candidate))::int) then return true; end if;
    end if;
  end loop;
  return false;
end $$;

-- Guest players have no auth.uid(). Authorize each action by seat secret under
-- the room lock. The public RPC can never select/list rooms or return secrets.
create function mapsy_duels.act(action text, secret uuid, room_code text, data jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  r mapsy_duels.rooms;
  q mapsy_duels.questions;
  t timestamptz := clock_timestamp();
  cutoff timestamptz;
  seat int;
  turn int;
  nickname text;
  chapters int[];
begin
  if secret is null or action is null or data is null or octet_length(data::text) > 1024 then
    return jsonb_build_object('error','invalid');
  end if;
  if action in ('create','join') then
    nickname := nullif(trim(left(regexp_replace(data->>'name','[[:cntrl:]]','','g'),20)), '');
    nickname := coalesce(nickname,'guest' || (100 + floor(random()*900))::int);
  end if;
  if action = 'create' then
    delete from mapsy_duels.rooms where expires < t;
    loop
      insert into mapsy_duels.rooms (code,keys,names,seen,expires)
        values (upper(left(gen_random_uuid()::text,8)),array[secret],array[nickname],array[t],t+interval '2 minutes')
        on conflict do nothing returning * into r;
      exit when found;
    end loop;
    seat := 1;
  else
    select * into r from mapsy_duels.rooms where code = room_code for update;
    t := clock_timestamp();
    if not found or r.expires < t then return jsonb_build_object('error','expired'); end if;
    if r.opens is null then
      if r.seen[1] < t-interval '45 seconds' then
        delete from mapsy_duels.rooms where code = r.code;
        return jsonb_build_object('error','expired');
      end if;
      if r.seen[2] < t-interval '45 seconds' then
        r.keys := r.keys[1:1]; r.names := r.names[1:1]; r.seen := r.seen[1:1];
      end if;
    end if;
    seat := array_position(r.keys,secret);
    if seat is null and action = 'join' then
      if r.opens is not null or r.keys[2] is not null then return jsonb_build_object('error','full'); end if;
      seat := 2;
      r.keys[2] := secret;
      if nickname = r.names[1] and nickname ~ '^guest[0-9]{3}$' then
        nickname := 'guest' || (100 + (right(nickname,3)::int - 99) % 900);
      end if;
      r.names[2] := nickname;
    end if;
    if seat is null then return jsonb_build_object('error','expired'); end if;
  end if;

  if action = 'leave' and r.opens is null then
    if seat = 1 then
      delete from mapsy_duels.rooms where code = r.code;
      return '{}'::jsonb;
    end if;
    r.keys := r.keys[1:1]; r.names := r.names[1:1]; r.seen := r.seen[1:1];
  else
    r.seen[seat] := t;
  end if;
  if action in ('edit','start') and (seat <> 1 or r.opens is not null) then
    return jsonb_build_object('error','locked');
  end if;
  if action = 'edit' then
    select array_agg(id::int order by ord) into chapters
      from jsonb_array_elements_text(data->'playlist') with ordinality as items(id,ord);
    chapters := coalesce(chapters,'{}');
    if not chapters <@ array[1,3,4,5,6,7,8,9]
       or cardinality(chapters) <> (select count(distinct id) from unnest(chapters) id)
       or coalesce(data->>'seconds','') not in ('15','25','45') then
      return jsonb_build_object('error','invalid');
    end if;
    r.playlist := chapters;
    r.seconds := (data->>'seconds')::int;
  elsif action = 'start' then
    if cardinality(r.playlist) = 0 or r.keys[2] is null or r.seen[2] < t-interval '10 seconds' then
      return jsonb_build_object('error','waiting');
    end if;
    select array_agg(id order by array_position(r.playlist,chapter), random()) into r.deck
      from mapsy_duels.questions where chapter = any(r.playlist);
    r.opens := t + interval '4 seconds';
  end if;

  -- A poll or submission advances expired turns, including after a suspended tab.
  -- Never publish either answer until both have locked in or time has expired.
  turn := jsonb_array_length(r.results)+1;
  while turn <= cardinality(r.deck) and r.forfeited is null loop
    cutoff := r.opens + make_interval(secs => r.seconds);
    if action = 'answer' and data->>'turn' = turn::text and r.locked[seat] is null
       and t >= r.opens and t < cutoff then
      select * into strict q from mapsy_duels.questions where id = r.deck[turn];
      r.locked[seat] := mapsy_duels.correct(q, data);
    end if;
    exit when t < cutoff and array_position(r.locked,null) is not null;
    r.results := r.results || jsonb_build_array(r.locked);
    r.locked := array[null,null]::boolean[];
    r.opens := least(t,cutoff) + interval '3.5 seconds';
    turn := turn+1;
  end loop;
  if turn <= cardinality(r.deck) and r.forfeited is null then
    if action = 'leave' then r.forfeited := seat;
    elsif r.seen[3-seat] < t-interval '60 seconds' then r.forfeited := 3-seat;
    end if;
  end if;

  -- Avoid rewriting the row on every short poll. Expiry cleanup is indexed.
  if action <> 'poll' or exists (
    select 1 from mapsy_duels.rooms old where old.code=r.code and
      (old.seen[seat] < t-interval '4 seconds' or old.keys <> r.keys or old.results <> r.results
       or old.forfeited is distinct from r.forfeited)
  ) then
    update mapsy_duels.rooms set keys=r.keys, names=r.names, seen=r.seen,
      expires=t+interval '2 minutes', playlist=r.playlist, seconds=r.seconds, deck=r.deck,
      opens=r.opens, locked=r.locked, results=r.results, forfeited=r.forfeited where code=r.code;
  end if;
  return jsonb_build_object('code',r.code,'seat',seat,'names',r.names,'playlist',r.playlist,
    'seconds',r.seconds,'deck',r.deck,'results',r.results,'locked',r.locked[seat] is not null,
    'forfeited',r.forfeited,'opens',extract(epoch from r.opens)*1000,'now',extract(epoch from t)*1000);
end $$;

revoke all on all functions in schema mapsy_duels from public, anon, authenticated;
grant usage on schema mapsy_duels to anon, authenticated;
grant execute on function mapsy_duels.act(text,uuid,text,jsonb) to anon, authenticated;

create function public.mapsy_duel(p_action text, p_key uuid, p_code text, p_data jsonb)
returns jsonb language sql security invoker set search_path = '' as $$
  select mapsy_duels.act(p_action,p_key,p_code,p_data);
$$;
revoke all on function public.mapsy_duel(text,uuid,text,jsonb) from public;
grant execute on function public.mapsy_duel(text,uuid,text,jsonb) to anon, authenticated;

-- Run in one transaction against the existing leaderboard.
lock table mappy_private.scores in share row exclusive mode;

create function mappy_private.nickname_key(value text)
returns text language sql immutable strict set search_path = ''
as $$ select lower(trim(regexp_replace(value, '[[:space:]]+', ' ', 'g'))) $$;

-- Preserve every score. Resolve legacy collisions in leaderboard order.
do $$
declare
  entry record;
  suffix text;
  candidate text;
  n integer;
begin
  for entry in
    select * from (
      select id, nickname, row_number() over (
        partition by mappy_private.nickname_key(nickname) order by xp desc, id
      ) as position from mappy_private.scores
    ) ranked where position > 1 order by id
  loop
    n := 2;
    loop
      suffix := ' ' || n;
      candidate := rtrim(left(entry.nickname, 20-length(suffix))) || suffix;
      exit when not exists (
        select from mappy_private.scores
        where mappy_private.nickname_key(nickname) = mappy_private.nickname_key(candidate)
      );
      n := n + 1;
    end loop;
    update mappy_private.scores set nickname = candidate where id = entry.id;
  end loop;
end $$;

create unique index mappy_unique_nickname
on mappy_private.scores (mappy_private.nickname_key(nickname));

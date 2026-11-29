-- Align existing playlist rows with the local playlist order.
-- Run once in Supabase SQL Editor; this does not add or delete tracks.
update public.music as music
set sort_order = ordered.sort_order
from (values
  ('Color Your Night', 1),
  ('Fly-Day Chinatown', 2),
  ('アイドル', 3),
  ('廻廻奇譚', 4),
  ('Phantom', 5),
  ('Walk', 6),
  ('Sonne', 7),
  ('Fantasy', 8)
) as ordered(title, sort_order)
where music.title = ordered.title;

-- Jompt — Supabase schema (migration from JSON shards, see README).
-- Run in the Supabase SQL Editor. RLS: public read, writes only via service role.
create extension if not exists pg_trgm;

create table if not exists prompts (
  id text primary key,
  slug text unique not null,
  title text not null,
  author text not null check (author in ('moy','agot','tole')),
  gallery text not null,
  category text not null,
  tags text[] not null default '{}',
  style text not null default 'Modern',
  price_idr integer,
  source_url text not null default '',
  preview_url text,
  prompt_excerpt text not null default '',
  prompt text not null default '',
  preview_site jsonb,
  updated_at date not null default current_date
);

create index if not exists prompts_search_idx
  on prompts using gin (to_tsvector('english', title || ' ' || category || ' ' || array_to_string(tags, ' ') || ' ' || prompt));
create index if not exists prompts_trgm_idx on prompts using gin (title gin_trgm_ops);
create index if not exists prompts_gallery_idx on prompts (gallery);
create index if not exists prompts_category_idx on prompts (category);
create index if not exists prompts_sort_idx on prompts (updated_at desc, title asc);

alter table prompts enable row level security;
create policy "read public" on prompts for select using (true);
-- Writes (insert/update) only via service_role / API route with the service key.
-- Never put the service key in client code.

-- Storage: create a public bucket named `previews` in Dashboard > Storage,
-- upload previews there, fill prompts.preview_url with the public URL.
-- (While still on JSON: previews are files in public/previews/ and the preview field in the JSON.)

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  json_schema jsonb NOT NULL,
  facets jsonb NOT NULL,
  dedupe_rules jsonb NOT NULL,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  title text NOT NULL,
  primary_creator text,
  year integer,
  tags text[] NOT NULL DEFAULT '{}',
  shelf text NOT NULL DEFAULT 'wishlist',
  rating integer,
  notes text,
  attributes jsonb NOT NULL DEFAULT '{}'::jsonb,
  sources jsonb NOT NULL DEFAULT '[]'::jsonb,
  external_ids jsonb NOT NULL DEFAULT '{}'::jsonb,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  embedding vector(1024),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_items_fts
  ON items USING GIN (to_tsvector('simple', title || ' ' || coalesce(primary_creator, '')));

CREATE INDEX IF NOT EXISTS idx_items_attributes
  ON items USING GIN (attributes);

CREATE INDEX IF NOT EXISTS idx_items_embedding
  ON items USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

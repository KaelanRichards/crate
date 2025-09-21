import { sql } from "drizzle-orm";
import { db } from "@/lib/db";

export async function searchItems(query: string, limit = 24) {
  if (!query.trim()) {
    const result = await db.execute(sql`
      SELECT id, title, primary_creator, images, tags
      FROM items
      ORDER BY created_at DESC
      LIMIT ${limit}
    `);
    return result.rows;
  }

  const statement = sql`
    SELECT id, title, primary_creator, images, tags
    FROM items
    WHERE to_tsvector('simple', title || ' ' || coalesce(primary_creator,'')) @@ plainto_tsquery('simple', ${query})
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  const result = await db.execute(statement);
  return result.rows;
}

export async function fetchSimilarItems(id: string, limit = 24) {
  const base = await db.execute(sql`SELECT embedding, category_id FROM items WHERE id = ${id}`);
  const raw = base.rows[0] as { embedding: number[]; category_id: string } | undefined;
  if (!raw) return [];
  const rows = await db.execute(sql`
    SELECT id, title, images, primary_creator, tags, 1 - (embedding <=> ${raw.embedding}) AS similarity
    FROM items
    WHERE id <> ${id} AND category_id = ${raw.category_id}
    ORDER BY embedding <=> ${raw.embedding}
    LIMIT ${limit}
  `);
  return rows.rows;
}

export async function listItemsByShelf(shelf: "owned" | "wishlist" | "borrowed", limit = 50) {
  const result = await db.execute(sql`
    SELECT id, title, primary_creator, images, tags
    FROM items
    WHERE shelf = ${shelf}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `);
  return result.rows;
}

export async function getItemById(id: string) {
  const result = await db.execute(sql`
    SELECT * FROM items WHERE id = ${id}
  `);
  return result.rows[0];
}

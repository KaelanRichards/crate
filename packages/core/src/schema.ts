import { pgTable, text, integer, timestamp, uuid, jsonb, vector } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  jsonSchema: jsonb("json_schema").notNull(),
  facets: jsonb("facets").notNull(),
  dedupeRules: jsonb("dedupe_rules").notNull(),
  version: integer("version").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow()
});

export const items = pgTable("items", {
  id: uuid("id").defaultRandom().primaryKey(),
  categoryId: uuid("category_id").references(() => categories.id).notNull(),
  title: text("title").notNull(),
  primaryCreator: text("primary_creator"),
  year: integer("year"),
  tags: text("tags").array().$type<string[]>().default([]),
  shelf: text("shelf").$type<"owned" | "wishlist" | "borrowed">().default("wishlist"),
  rating: integer("rating"),
  notes: text("notes"),
  attributes: jsonb("attributes").notNull().default({}),
  sources: jsonb("sources").notNull().default([]),
  externalIds: jsonb("external_ids").notNull().default({}),
  images: jsonb("images").notNull().default([]),
  embedding: vector("embedding", { dimensions: 1024 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow()
});

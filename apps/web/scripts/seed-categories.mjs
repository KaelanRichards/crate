import { resolve } from "node:path";
import { config as loadEnv } from "dotenv";
import pg from "pg";

const envLocalPath = resolve(process.cwd(), ".env.local");
loadEnv({ path: envLocalPath, override: true });
loadEnv();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set. Aborting seeding.");
  process.exit(1);
}

const client = new pg.Client({ connectionString });

const bookSchema = {
  type: "object",
  properties: {
    isbn13: { type: "string" },
    publisher: { type: "string" },
    page_count: { type: "integer" },
    language: { type: "string" }
  }
};

const bookFacets = {
  fields: [
    { kind: "text", path: "attributes.publisher", label: "Publisher", search: "contains" },
    { kind: "enum", path: "attributes.language", label: "Language", options: ["English", "Spanish", "French"] },
    { kind: "number", path: "attributes.page_count", label: "Pages" },
    { kind: "year", path: "year", label: "Year" }
  ]
};

const recordSchema = {
  type: "object",
  properties: {
    discogs_id: { type: "string" },
    label: { type: "string" },
    format: { type: "string" }
  }
};

const recordFacets = {
  fields: [
    { kind: "text", path: "attributes.label", label: "Label" },
    { kind: "enum", path: "attributes.format", label: "Format", options: ["LP", "EP", "Single", "Cassette"] },
    { kind: "year", path: "year", label: "Year" }
  ]
};

const insertSQL = `
  INSERT INTO "categories" ("slug", "name", "json_schema", "facets", "dedupe_rules")
  VALUES
    ($1, $2, $3::jsonb, $4::jsonb, $5::jsonb),
    ($6, $7, $8::jsonb, $9::jsonb, $10::jsonb)
  ON CONFLICT ("slug") DO NOTHING;
`;

async function run() {
  await client.connect();
  await client.query(insertSQL, [
    "book",
    "Book",
    JSON.stringify(bookSchema),
    JSON.stringify(bookFacets),
    JSON.stringify({ key: "isbn13" }),
    "record",
    "Record",
    JSON.stringify(recordSchema),
    JSON.stringify(recordFacets),
    JSON.stringify({ key: "discogs_id" })
  ]);
  await client.end();
  console.log("Seeded categories (if they did not already exist)");
}

run().catch(async (error) => {
  console.error("Seeding failed:", error);
  try {
    await client.end();
  } catch {}
  process.exit(1);
});

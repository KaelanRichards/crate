import { db } from "@/lib/db";
import { categories } from "@/lib/schema";
import { bookSchema, bookFacets } from "./schemas/book";
import { recordSchema, recordFacets } from "./schemas/record";

async function main() {
  await db
    .insert(categories)
    .values([
      {
        slug: "book",
        name: "Book",
        jsonSchema: bookSchema,
        facets: bookFacets,
        dedupeRules: { key: "isbn13" }
      },
      {
        slug: "record",
        name: "Record",
        jsonSchema: recordSchema,
        facets: recordFacets,
        dedupeRules: { key: "discogs_id" }
      }
    ])
    .onConflictDoNothing();

  console.log("Seeded categories (if they did not already exist)");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });

import Ajv from "ajv";
import { db, items } from "./db";
import { scrape } from "./scrape";
import { PLUGINS } from "./plugins";
import { aiTagsAndSummary, orEmbed } from "./openrouter";

const ajv = new Ajv({ allowUnionTypes: true });

export async function handleIngest(url: string) {
  const raw = await scrape(url);

  const [plugin] = PLUGINS
    .map((p) => ({ plugin: p, score: p.detect(raw) }))
    .sort((a, b) => b.score - a.score);

  if (!plugin) {
    throw new Error("No plugin available for this URL");
  }

  let normalized = plugin.normalize(raw);
  if (!normalized) {
    throw new Error("Failed to normalize content");
  }

  if (plugin.enrich) {
    normalized = await plugin.enrich(normalized);
  }

  const category = await db.query.categories.findFirst({
    where: (cat, { eq }) => eq(cat.slug, plugin.slug)
  });

  if (!category) {
    throw new Error(`Category '${plugin.slug}' not found. Make sure categories are seeded.`);
  }

  const validate = ajv.compile(category.jsonSchema as any);
  const attributes = normalized.attributes ?? {};
  if (!validate(attributes)) {
    throw new Error(`Attributes failed schema validation: ${JSON.stringify(validate.errors ?? [])}`);
  }

  const ai = await aiTagsAndSummary({
    category: plugin.slug,
    title: normalized.title,
    primaryCreator: normalized.primaryCreator,
    attributes
  });

  const embeddingInput = `${plugin.slug}: ${normalized.title} ${normalized.primaryCreator ?? ""} ${JSON.stringify(attributes)} ${(ai.tags ?? []).join(" ")}`;
  const embedding = await orEmbed(embeddingInput);

  const sourceUrl = new URL(raw.finalUrl ?? raw.url);

  const inserted = await db
    .insert(items)
    .values({
      categoryId: category.id,
      title: normalized.title,
      primaryCreator: normalized.primaryCreator,
      year: normalized.year,
      tags: ai.tags ?? [],
      notes: ai.summary ?? "",
      attributes,
      externalIds: normalized.externalIds ?? {},
      images: normalized.images ?? [],
      sources: [
        {
          url: sourceUrl.toString(),
          domain: sourceUrl.hostname,
          fetchedAt: new Date().toISOString(),
          fields: []
        }
      ],
      embedding
    })
    .returning({ id: items.id });

  return inserted[0]?.id;
}

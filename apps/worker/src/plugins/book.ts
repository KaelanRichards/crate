import type { CategoryPlugin } from "./types";

export const book: CategoryPlugin = {
  slug: "book",
  jsonSchema: {
    type: "object",
    properties: {
      isbn13: { type: "string" },
      publisher: { type: "string" },
      page_count: { type: "integer" },
      language: { type: "string" }
    }
  },
  facets: {
    fields: [
      { kind: "text", path: "attributes.publisher", label: "Publisher", search: "contains" },
      { kind: "enum", path: "attributes.language", label: "Language", options: [] },
      { kind: "number", path: "attributes.page_count", label: "Pages" },
      { kind: "year", path: "year", label: "Year" }
    ]
  },
  detect: (raw) => {
    const entry = (raw.jsonld || []).find((node: any) => node["@type"] === "Book");
    if (entry) return 0.95;
    if (/isbn/i.test(raw.html)) return 0.6;
    return 0.2;
  },
  normalize: (raw) => {
    const ld = (raw.jsonld || []).find((node: any) => node["@type"] === "Book") ?? {};
    const title = ld.name || raw.og["og:title"] || "";
    if (!title) return null;
    const author = ld.author?.name ?? raw.og["book:author"];
    const year = parseInt(ld.datePublished, 10) || undefined;
    const img = raw.og["og:image"];
    return {
      title,
      primaryCreator: author,
      year,
      attributes: {
        isbn13: ld.isbn,
        publisher: ld.publisher?.name ?? ld.publisher,
        page_count: ld.numberOfPages ? Number(ld.numberOfPages) : undefined,
        language: ld.inLanguage
      },
      images: img ? [{ role: "cover", url: new URL(img, raw.finalUrl).toString() }] : []
    };
  },
  dedupeKey: (item) => (item.attributes as any).isbn13
};

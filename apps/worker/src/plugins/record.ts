import type { CategoryPlugin } from "./types";

export const record: CategoryPlugin = {
  slug: "record",
  jsonSchema: {
    type: "object",
    properties: {
      label: { type: "string" },
      catalog_number: { type: "string" },
      format: { type: "string" }
    }
  },
  facets: {
    fields: [
      { kind: "text", path: "attributes.label", label: "Label" },
      { kind: "enum", path: "attributes.format", label: "Format", options: ["LP", "EP", "Single", "Cassette"] },
      { kind: "year", path: "year", label: "Year" }
    ]
  },
  detect: (raw) => {
    if (/discogs|bandcamp|vinyl/i.test(raw.finalUrl)) return 0.8;
    if (/tracklist|catalog/i.test(raw.html)) return 0.5;
    return 0.1;
  },
  normalize: (raw) => {
    const ld = (raw.jsonld || []).find((node: any) => node["@type"] === "MusicAlbum") ?? {};
    const title = ld.name || raw.og["og:title"] || "";
    if (!title) return null;
    const artist = ld.byArtist?.name || raw.og["music:musician"];
    const date = ld.datePublished || ld.releaseDate;
    const year = date ? Number(String(date).slice(0, 4)) : undefined;
    const img = raw.og["og:image"];
    return {
      title,
      primaryCreator: artist,
      year,
      attributes: {
        label: ld.recordLabel?.name ?? ld.recordLabel,
        catalog_number: ld.catalogNumber,
        format: raw.og["music:album:format"]
      },
      images: img ? [{ role: "cover", url: new URL(img, raw.finalUrl).toString() }] : []
    };
  }
};

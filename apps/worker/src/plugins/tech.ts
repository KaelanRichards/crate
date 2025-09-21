import type { CategoryPlugin } from "./types";

export const tech: CategoryPlugin = {
  slug: "tech",
  jsonSchema: {
    type: "object",
    properties: {
      brand: { type: "string" },
      model: { type: "string" },
      product_type: { type: "string" }
    }
  },
  facets: {
    fields: [
      { kind: "enum", path: "attributes.product_type", label: "Type", options: ["Laptop", "Phone", "Tablet", "Accessory"] },
      { kind: "text", path: "attributes.brand", label: "Brand" }
    ]
  },
  detect: (raw) => {
    if (/specifications|tech specs|processor/i.test(raw.html)) return 0.7;
    if (/bestbuy|apple|android|laptop/i.test(raw.finalUrl)) return 0.5;
    return 0.15;
  },
  normalize: (raw) => {
    const ogTitle = raw.og["og:title"] ?? "";
    const title = ogTitle || "";
    if (!title) return null;
    const brand = raw.og["product:brand"];
    const image = raw.og["og:image"];
    return {
      title,
      primaryCreator: brand,
      attributes: {
        brand,
        product_type: raw.og["product:category"],
        model: raw.og["product:model"]
      },
      images: image ? [{ role: "cover", url: new URL(image, raw.finalUrl).toString() }] : []
    };
  }
};

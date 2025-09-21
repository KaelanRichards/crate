export const recordSchema = {
  type: "object",
  properties: {
    discogs_id: { type: "string" },
    label: { type: "string" },
    format: { type: "string" }
  }
};

export const recordFacets = {
  fields: [
    { kind: "text", path: "attributes.label", label: "Label" },
    { kind: "enum", path: "attributes.format", label: "Format", options: ["LP", "EP", "Single", "Cassette"] },
    { kind: "year", path: "year", label: "Year" }
  ]
};

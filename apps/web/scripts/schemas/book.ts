export const bookSchema = {
  type: "object",
  properties: {
    isbn13: { type: "string" },
    publisher: { type: "string" },
    page_count: { type: "integer" },
    language: { type: "string" }
  }
};

export const bookFacets = {
  fields: [
    { kind: "text", path: "attributes.publisher", label: "Publisher", search: "contains" },
    { kind: "enum", path: "attributes.language", label: "Language", options: ["English", "Spanish", "French"] },
    { kind: "number", path: "attributes.page_count", label: "Pages" },
    { kind: "year", path: "year", label: "Year" }
  ]
};

export type RawExtract = {
  url: string;
  finalUrl: string;
  html: string;
  og: Record<string, string>;
  jsonld: any[];
};

export type NormalizeResult = {
  title: string;
  primaryCreator?: string;
  year?: number;
  attributes: Record<string, unknown>;
  externalIds?: Record<string, string>;
  images?: { role: "cover" | "gallery"; url: string; alt?: string }[];
};

export interface CategoryPlugin {
  slug: string;
  jsonSchema: object;
  facets: object;
  detect(raw: RawExtract): number;
  normalize(raw: RawExtract): NormalizeResult | null;
  enrich?(item: NormalizeResult): Promise<NormalizeResult>;
  dedupeKey?(item: NormalizeResult): string | undefined;
}

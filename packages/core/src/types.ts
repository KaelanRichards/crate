export type Source = {
  url: string;
  domain: string;
  fetchedAt: string;
  fields: string[];
};

export type Image = {
  role: "cover" | "gallery";
  url: string;
  alt?: string;
};

export type ItemAttributes = Record<string, unknown>;

export type ItemRecord = {
  id: string;
  categoryId: string;
  title: string;
  primaryCreator?: string | null;
  year?: number | null;
  tags: string[];
  shelf: "owned" | "wishlist" | "borrowed";
  rating?: number | null;
  notes?: string | null;
  attributes: ItemAttributes;
  sources: Source[];
  externalIds: Record<string, string>;
  images: Image[];
  createdAt: Date;
  updatedAt: Date;
};

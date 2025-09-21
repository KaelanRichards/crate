"use client";

import { useEffect, useState } from "react";
import { ItemCard } from "@/components/item-card";

export type SimilarRowProps = {
  itemId: string;
};

type SimilarItem = {
  id: string;
  title: string;
  images?: { url: string }[];
  primary_creator?: string | null;
  tags?: string[] | null;
  similarity?: number;
};

export function SimilarRow({ itemId }: SimilarRowProps) {
  const [items, setItems] = useState<SimilarItem[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/similar?id=${encodeURIComponent(itemId)}`);
      if (!res.ok) return;
      const payload = await res.json();
      setItems(payload);
    }
    load();
  }, [itemId]);

  if (!items.length) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Similar</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

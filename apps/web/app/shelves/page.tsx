import Link from "next/link";
import { Filters } from "@/components/filters";
import { ItemCard } from "@/components/item-card";
import { listItemsByShelf } from "@/lib/queries";
import { db, categories } from "@/lib/db";

type ShelvesPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

const SHELVES: { slug: "owned" | "wishlist" | "borrowed"; label: string; description: string }[] = [
  { slug: "owned", label: "Owned", description: "Things you already have" },
  { slug: "wishlist", label: "Wishlist", description: "Things you want next" },
  { slug: "borrowed", label: "Borrowed", description: "Things you have on loan" }
];

export default async function ShelvesPage({ searchParams }: ShelvesPageProps) {
  const shelf = (searchParams.shelf as string) ?? "owned";
  const activeShelf = SHELVES.find((entry) => entry.slug === shelf) ?? SHELVES[0];
  const [items, categoryConfigs] = await Promise.all([
    listItemsByShelf(activeShelf.slug),
    db.select().from(categories)
  ]);

  const facets = (categoryConfigs[0]?.facets as { fields?: any[] } | undefined)?.fields ?? [];

  return (
    <div className="container grid gap-8 py-8 lg:grid-cols-[240px_1fr]">
      <Filters fields={facets as any} />
      <section className="space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">{activeShelf.label}</h1>
            <p className="text-sm text-muted-foreground">{activeShelf.description}</p>
          </div>
          <nav className="flex gap-2 text-sm">
            {SHELVES.map((entry) => (
              <Link
                key={entry.slug}
                href={`/shelves?shelf=${entry.slug}`}
                className={`rounded-full px-3 py-1 ${
                  entry.slug === activeShelf.slug ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {entry.label}
              </Link>
            ))}
          </nav>
        </header>
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
            Nothing here yet. Try adding something from the <Link href="/add" className="text-primary">Add page</Link>.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item: any) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

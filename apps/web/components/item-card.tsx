import Image from "next/image";
import Link from "next/link";

export type ItemCardProps = {
  item: {
    id: string;
    title: string;
    primary_creator?: string | null;
    tags?: string[] | null;
    images?: { role?: string | null; url: string; alt?: string | null }[] | null;
  };
};

const FALLBACK_IMAGE = "https://placehold.co/400x600?text=Crate";

export function ItemCard({ item }: ItemCardProps) {
  const cover = item.images?.[0]?.url ?? FALLBACK_IMAGE;

  return (
    <Link
      href={`/items/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[3/4] w-full bg-muted">
        <Image
          src={cover}
          alt={item.title}
          fill
          className="object-cover transition group-hover:scale-105"
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div>
          <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-foreground">{item.title}</h3>
          {item.primary_creator && (
            <p className="text-xs text-muted-foreground">{item.primary_creator}</p>
          )}
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

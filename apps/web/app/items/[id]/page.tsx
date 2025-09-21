import Image from "next/image";
import { notFound } from "next/navigation";
import { SimilarRow } from "@/components/similar-row";
import { getItemById } from "@/lib/queries";

export default async function ItemDetailPage({ params }: { params: { id: string } }) {
  const item = await getItemById(params.id);
  if (!item) return notFound();

  const cover = item.images?.[0]?.url ?? "https://placehold.co/600x800?text=Crate";

  return (
    <div className="container grid gap-10 py-10 lg:grid-cols-[320px_1fr]">
      <div className="space-y-6">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border bg-muted">
          <Image src={cover} alt={item.title} fill className="object-cover" sizes="320px" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold">{item.title}</h1>
          {item.primary_creator && <p className="text-lg text-muted-foreground">{item.primary_creator}</p>}
          <div className="flex flex-wrap gap-2">
            {item.tags?.map((tag: string) => (
              <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-10">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Details</h2>
          <dl className="grid gap-3 text-sm">
            {item.year && (
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">Year</span>
                <span className="font-medium">{item.year}</span>
              </div>
            )}
            {Object.entries(item.attributes ?? {}).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between border-b border-border pb-2">
                <span className="text-muted-foreground">{key}</span>
                <span className="font-medium">{String(value)}</span>
              </div>
            ))}
          </dl>
        </section>
        {item.notes && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold">Summary</h2>
            <p className="text-muted-foreground">{item.notes}</p>
          </section>
        )}
        {item.sources && item.sources.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold">Sources</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {item.sources.map((source: any, index: number) => (
                <li key={`${source.url}-${index}`}>
                  <a href={source.url} className="text-primary" target="_blank" rel="noreferrer">
                    {source.domain ?? source.url}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <SimilarRow itemId={params.id} />
      </div>
    </div>
  );
}

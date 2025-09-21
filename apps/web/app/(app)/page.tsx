import { AddUrlForm } from "@/components/add-url-form";
import { ItemCard } from "@/components/item-card";
import { searchItems } from "@/lib/queries";

export default async function Page() {
  const items = await searchItems("");

  return (
    <div className="container space-y-6 py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Inbox</h1>
          <p className="text-sm text-muted-foreground">Newest items you have added to Crate.</p>
        </div>
        <AddUrlForm />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item: any) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

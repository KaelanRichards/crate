import { AddUrlForm } from "@/components/add-url-form";

export default function AddPage() {
  return (
    <div className="container flex flex-col items-center gap-6 py-16 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Add anything to Crate</h1>
        <p className="text-muted-foreground">
          Paste a link and we will fetch the metadata, enrich the entry, and drop a card in your inbox.
        </p>
      </div>
      <AddUrlForm />
    </div>
  );
}

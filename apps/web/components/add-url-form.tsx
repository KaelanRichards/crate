"use client";

import { useState, type KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AddUrlForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit() {
    if (!url) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to enqueue");
      }
      setUrl("");
      setMessage("Added to Crate");
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <div className="flex gap-2">
        <Input
          placeholder="Paste a link…"
          value={url}
          disabled={loading}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button onClick={submit} disabled={!url || loading}>
          {loading ? "Adding…" : "Add"}
        </Button>
      </div>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </div>
  );
}

"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type FacetField =
  | {
      kind: "text";
      path: string;
      label: string;
      placeholder?: string;
    }
  | {
      kind: "enum";
      path: string;
      label: string;
      options: string[];
    }
  | {
      kind: "number";
      path: string;
      label: string;
    }
  | {
      kind: "year";
      path: string;
      label: string;
    };

export type FiltersProps = {
  fields: FacetField[];
};

export function Filters({ fields }: FiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const currentValues = useMemo(() => {
    const map = new Map<string, string>();
    searchParams.forEach((value, key) => map.set(key, value));
    return map;
  }, [searchParams]);

  function updateQuery(updater: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    updater(params);
    startTransition(() => {
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname);
    });
  }

  function handleInput(path: string, value: string) {
    updateQuery((params) => {
      if (!value) {
        params.delete(path);
      } else {
        params.set(path, value);
      }
    });
  }

  function clearAll() {
    startTransition(() => {
      router.replace(pathname);
    });
  }

  return (
    <aside className="flex w-64 flex-col gap-4 rounded-lg border border-border bg-card p-4 text-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Filters</h2>
        <Button variant="ghost" size="sm" onClick={clearAll} disabled={pending}>
          Clear
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        {fields.map((field) => {
          const value = currentValues.get(field.path) ?? "";
          switch (field.kind) {
            case "text":
              return (
                <label key={field.path} className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">{field.label}</span>
                  <Input
                    placeholder={field.placeholder ?? "Contains"}
                    value={value}
                    onChange={(event) => handleInput(field.path, event.target.value)}
                    disabled={pending}
                  />
                </label>
              );
            case "enum":
              return (
                <label key={field.path} className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">{field.label}</span>
                  <select
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                    value={value}
                    onChange={(event) => handleInput(field.path, event.target.value)}
                    disabled={pending}
                  >
                    <option value="">Any</option>
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              );
            case "number":
            case "year":
              return (
                <label key={field.path} className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">{field.label}</span>
                  <Input
                    type="number"
                    placeholder={field.kind === "year" ? "Year" : "Value"}
                    value={value}
                    onChange={(event) => handleInput(field.path, event.target.value)}
                    disabled={pending}
                  />
                </label>
              );
            default:
              return null;
          }
        })}
      </div>
    </aside>
  );
}

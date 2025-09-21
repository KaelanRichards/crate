import { NextResponse } from "next/server";
import { fetchSimilarItems } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const rows = await fetchSimilarItems(id);
  return NextResponse.json(rows);
}

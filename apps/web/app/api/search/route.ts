import { NextResponse } from "next/server";
import { searchItems } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const rows = await searchItems(q);
  return NextResponse.json(rows);
}

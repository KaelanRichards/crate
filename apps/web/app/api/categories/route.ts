import { NextResponse } from "next/server";
import { db, categories } from "@/lib/db";

export async function GET() {
  const list = await db.select().from(categories);
  return NextResponse.json(list);
}

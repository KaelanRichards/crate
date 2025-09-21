import { NextResponse } from "next/server";
import { z } from "zod";
import { enqueue } from "@/lib/jobs";

const Body = z.object({ url: z.string().url() });

export async function POST(request: Request) {
  try {
    const body = Body.parse(await request.json());
    await enqueue("ingest:url", { url: body.url });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }
    console.error(error);
    return NextResponse.json({ error: "Failed to enqueue" }, { status: 500 });
  }
}

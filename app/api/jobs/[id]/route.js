import { getJobById } from "@/lib/jobs";
import { NextResponse } from "next/server";

export async function GET(_request, ctx) {
  const resolvedParams = await ctx.params;
  const id = resolvedParams?.id?.toString?.() || resolvedParams?.id || "";
  const job = getJobById(id);
  if (!job) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(job);
} 
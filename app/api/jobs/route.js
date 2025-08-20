import { filterJobs } from "@/lib/jobs";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "";
  const location = searchParams.get("location") || "";

  const data = filterJobs({ title, location });
  return NextResponse.json(data);
} 
import { NextResponse } from "next/server";

export async function POST(request) {
  const formData = await request.formData();
  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    coverLetter: formData.get("coverLetter"),
    resume: formData.get("resume")?.name || null,
    jobId: formData.get("jobId"),
  };

  // Simulate some processing delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({ success: true, message: "Application submitted", data: payload });
} 
"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";

function buildQuery(params) {
  const search = new URLSearchParams();
  if (params.title) search.set("title", params.title);
  if (params.location) search.set("location", params.location);
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export default function ApplyPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const id = params?.id?.toString?.() || "";
  const title = searchParams?.get("title") || "";
  const location = searchParams?.get("location") || "";

  const [status, setStatus] = useState({ submitting: false, success: false, message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ submitting: true, success: false, message: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("jobId", id);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data?.success) {
        setStatus({ submitting: false, success: true, message: data.message || "" });
        form.reset();
      } else {
        setStatus({ submitting: false, success: false, message: data?.message || "Something went wrong" });
      }
    } catch (err) {
      setStatus({ submitting: false, success: false, message: "Network error" });
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link href={`/jobs${buildQuery({ title, location })}`} className="text-sm text-blue-600 hover:underline">
          ← Back to jobs
        </Link>
        <h1 className="mt-4 text-2xl font-semibold">Apply for Job</h1>
        <p className="text-sm text-gray-600">Job ID: {id}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" encType="multipart/form-data">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Resume</label>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm file:mr-4 file:rounded file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Cover Letter</label>
            <textarea
              name="coverLetter"
              rows={5}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={status.submitting}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {status.submitting ? "Submitting..." : "Submit Application"}
          </button>

          {status.message && (
            <p className={`text-sm ${status.success ? "text-green-700" : "text-red-700"}`}>{status.message}</p>
          )}
        </form>
      </div>
    </div>
  );
} 
import { headers } from "next/headers";
import Link from "next/link";

function buildQuery(params) {
  const search = new URLSearchParams();
  if (params.title) search.set("title", params.title);
  if (params.location) search.set("location", params.location);
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

async function fetchJob(id) {
  const host = (await headers()).get("host");
  const protocol = process.env.VERCEL ? "https" : "http";
  const res = await fetch(`${protocol}://${host}/api/jobs/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function JobDetailPage(ctx) {
  const resolvedParams = await ctx.params;
  const resolvedSearchParams = await ctx.searchParams;

  const id = resolvedParams?.id?.toString?.() || resolvedParams?.id || "";
  const title = resolvedSearchParams instanceof URLSearchParams
    ? (resolvedSearchParams.get("title") || "").toString()
    : (resolvedSearchParams?.title || "").toString();
  const location = resolvedSearchParams instanceof URLSearchParams
    ? (resolvedSearchParams.get("location") || "").toString()
    : (resolvedSearchParams?.location || "").toString();

  const job = await fetchJob(id);
  if (!job) {
    return (
      <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-gray-600">Job not found.</p>
          <Link href={`/jobs${buildQuery({ title, location })}`} className="mt-4 inline-block text-blue-600 hover:underline">
            ← Back to jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href={`/jobs${buildQuery({ title, location })}`} className="text-sm text-blue-600 hover:underline">
          ← Back to jobs
        </Link>

        <h1 className="mt-4 text-2xl font-semibold">{job.title}</h1>
        <div className="mt-1 text-gray-800">{job.company}</div>
        <div className="mt-1 inline-flex rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
          {job.location}
        </div>

        <div className="prose prose-sm mt-6 max-w-none text-gray-700">
          <p>{job.description}</p>
        </div>

        <div className="mt-6">
          <Link
            href={`/apply/${job.id}${buildQuery({ title, location })}`}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
} 
import { headers } from "next/headers";
import Link from "next/link";

export const dynamic = "force-dynamic"; // SSR

function buildQuery(params) {
  const search = new URLSearchParams();
  if (params.title) search.set("title", params.title);
  if (params.location) search.set("location", params.location);
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

async function fetchJobs({ title, location }) {
  const host = (await headers()).get("host");
  const protocol = process.env.VERCEL ? "https" : "http";
  const qs = buildQuery({ title, location });
  const res = await fetch(`${protocol}://${host}/api/jobs${qs}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

async function fetchAllLocations() {
  const host = (await headers()).get("host");
  const protocol = process.env.VERCEL ? "https" : "http";
  const res = await fetch(`${protocol}://${host}/api/jobs`, { cache: "no-store" });
  if (!res.ok) return [];
  const all = await res.json();
  return Array.from(new Set(all.map((j) => j.location)));
}

export default async function JobsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const title = resolvedSearchParams instanceof URLSearchParams
    ? (resolvedSearchParams.get("title") || "").toString()
    : (resolvedSearchParams?.title || "").toString();
  const location = resolvedSearchParams instanceof URLSearchParams
    ? (resolvedSearchParams.get("location") || "").toString()
    : (resolvedSearchParams?.location || "").toString();

  const [jobs, uniqueLocations] = await Promise.all([
    fetchJobs({ title, location }),
    fetchAllLocations(),
  ]);

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Job Listings</h1>
            <p className="text-sm text-gray-600">Find your next opportunity</p>
          </div>
          <Link href="/" className="text-sm text-blue-600 hover:underline">Home</Link>
        </div>

        <form action="/jobs" method="get" className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            name="title"
            defaultValue={title}
            placeholder="Filter by title"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="location"
            defaultValue={location}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Locations</option>
            {uniqueLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Apply Filters
            </button>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Reset
            </Link>
          </div>
        </form>

        {jobs.length === 0 ? (
          <div className="rounded-md border border-dashed p-6 text-center text-sm text-gray-600">
            No jobs found. Try adjusting your filters.
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <li key={job.id} className="rounded-lg border bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-start justify-between">
                  <h2 className="text-lg font-semibold leading-snug">
                    <Link href={`/jobs/${job.id}${buildQuery({ title, location })}`} className="hover:underline">
                      {job.title}
                    </Link>
                  </h2>
                  <span className="ml-2 inline-flex rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                    {job.location}
                  </span>
                </div>
                <p className="text-sm text-gray-800">{job.company}</p>
                <p className="mt-2 text-sm text-gray-600">{job.description}</p>
                <div className="mt-3">
                  <Link
                    href={`/jobs/${job.id}${buildQuery({ title, location })}`}
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
} 
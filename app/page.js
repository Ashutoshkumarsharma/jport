import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-semibold">Welcome to Job Portal</h1>
        <p className="mt-2 text-gray-600">Browse jobs and apply easily.</p>
        <div className="mt-6">
          <Link
            href="/jobs"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            View Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-gray-600">The page you are looking for does not exist.</p>
        <div className="mt-6">
          <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
} 
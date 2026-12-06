export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-red-500">
        404
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        Page not found
      </p>

      <a
        href="/"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Back to Dashboard
      </a>
    </div>
  );
}
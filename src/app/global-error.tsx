'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-black text-white">
          <h2 className="text-2xl font-bold mb-4">A critical error occurred</h2>
          <button
            onClick={() => reset()}
            className="px-6 py-2 bg-white text-black rounded-md hover:bg-gray-200 transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

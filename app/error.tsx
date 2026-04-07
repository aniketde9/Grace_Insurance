"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F4F0] text-[#1A1A1A]">
      <div className="text-center">
        <h1 className="text-4xl font-serif mb-4">Something went wrong!</h1>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-[#2E5BFF] text-white rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

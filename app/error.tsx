"use client";

import { pageContent } from "@/content/pages";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-5 text-center">
      <div>
        <h1 className="display-title text-[44px]">
          {pageContent.error.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          {pageContent.error.description}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 min-h-11 rounded-full bg-black px-5 text-sm font-medium !text-white"
        >
          {pageContent.error.retry}
        </button>
      </div>
    </div>
  );
}

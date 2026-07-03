import { pageContent } from "@/content/pages";

export default function Loading() {
  return (
    <div className="grid min-h-[55vh] place-items-center font-mono text-[10px] text-muted">
      {pageContent.loading}
    </div>
  );
}

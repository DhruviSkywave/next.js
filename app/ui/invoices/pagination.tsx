"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Pagination({ totalPages }: { totalPages: number }) {
  const router = useRouter();
  const params = useSearchParams();

  const query = params.get("query") || "";
  const page = Number(params.get("page") || "1");

  const goToPage = (newPage: number) => {
    router.push(`/dashboard/invoices?query=${query}&page=${newPage}`);
  };

  return (
    <div className="flex justify-between mt-6 items-center">
      <button
        disabled={page <= 1}
        onClick={() => goToPage(page - 1)}
        className="px-3 py-2 border rounded disabled:opacity-50"
      >
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() => goToPage(page + 1)}
        className="px-3 py-2 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

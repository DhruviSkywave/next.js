"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/app/lib/utils";

export default function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();

  const search = params.get("query") || "";
  const page = params.get("page") || "1";

  const updateQuery = useDebounce((value: string) => {
    router.push(`/dashboard/invoices?query=${value}&page=1`);
  }, 400);

  return (
    <input
      type="text"
      placeholder="Search invoices..."
      defaultValue={search}
      onChange={(e) => updateQuery(e.target.value)}
      className="border rounded px-3 py-2 w-full"
    />
  );
}

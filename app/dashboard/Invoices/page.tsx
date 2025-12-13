// import { getLatestInvoices } from "../../lib/data"; // Adjust path if needed

// export default async function Page() {
//   const invoices = await getLatestInvoices();

//   return (
//     <div className="p-8">
//       <h1 className="text-xl font-semibold mb-4">Invoices</h1>

//       <ul className="space-y-4">
//         {invoices.map(invoice => (
//           <li key={invoice.id} className="border-b pb-2">
//             <strong>Invoice ID:</strong> {invoice.id} <br />
//             <strong>Customer:</strong> {invoice.customer} <br />
//             <strong>Amount:</strong> ${invoice.amount.toFixed(2)} <br />
//             <strong>Status:</strong> {invoice.status} <br />
//             <strong>Date:</strong> {invoice.date ? new Date(invoice.date).toLocaleDateString() : 'N/A'} <br />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import SearchBar from "@/app/ui/search";
import Table from "@/app/ui/invoices/table";
import Pagination from "@/app/ui/invoices/pagination";
import { getInvoicesCount, fetchFilteredInvoices } from "@/app/lib/data";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const resolvedSearchParams = await searchParams;

  const query = resolvedSearchParams?.query ?? "";
  const currentPage = Number(resolvedSearchParams?.page ?? 1);

  const ITEMS_PER_PAGE = 6;

  const invoices = await fetchFilteredInvoices(query, currentPage);
  const totalInvoices = await getInvoicesCount(query);
  const totalPages = Math.ceil(totalInvoices / ITEMS_PER_PAGE);

  return (
    <div className="space-y-6">
      <SearchBar />
      <Table query={query} currentPage={currentPage} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}


import Image from "next/image";
import { fetchFilteredInvoices, getInvoicesCount } from "@/app/lib/data";

export default async function Table({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);
  const totalInvoices = await getInvoicesCount(query);

  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(totalInvoices / ITEMS_PER_PAGE);

  return (
    <>
      <table className="w-full text-sm text-left">
        <thead className="border-b">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id} className="border-b">
              <td className="py-3 flex items-center space-x-2">
                {/* <Image
                  src={invoice.customer.image_url}
                  alt={invoice.customer.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                /> */}
                <span>{invoice.customer.name}</span>
              </td>

              <td>{invoice.customer.email}</td>
              <td>${invoice.amount}</td>
              <td>{invoice.status}</td>
              <td>{invoice.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination
      <div className="flex justify-between mt-6">
        <button disabled={currentPage <= 1}>Previous</button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button disabled={currentPage >= totalPages}>Next</button>
      </div> */}
    </>
  );
}

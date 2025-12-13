import { ArrowPathIcon } from '@heroicons/react/24/outline';
type Invoice = { id: string; name: string; email: string; amount: number };

export default function LatestInvoices({ invoices }: { invoices: Invoice[] }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Latest Invoices</h2>
      <ul>
        {invoices.map(({ id, name, email, amount }) => (
          <li key={id} className="flex justify-between border-b py-2">
            
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-sm text-gray-500">{email}</p>
            </div>
            <div className="font-semibold">${Number(amount).toFixed(2)}</div>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center space-x-1 text-gray-500">
        <ArrowPathIcon  className="w-5 h-5 text-gray-400" />
        <span>Updated just now</span>
      </div>
    </div>
  );
}

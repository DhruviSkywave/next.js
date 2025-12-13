// import { getTasks } from "@/app/lib/data";

// export default async function DashboardPage() {
//   const tasks = await getTasks(); // MongoDB fetch

//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter(task => task.completed).length;

//   return (
//     <div>
//       <h1>Dashboard Overview</h1>
//       <p>Total tasks: {totalTasks}</p>
//       <p>Completed tasks: {completedTasks}</p>

//       <ul>
//         {tasks.map(task => (
//           <li key={task._id.toString()}>
//             {task.title} — {task.completed ? "✅" : "❌"}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import clientPromise from '../../lib/mongodb';
import RevenueChart from '../../ui/dashboard/revenue-chart';
import LatestInvoices from '../../ui/dashboard/latest-invoices';
import StatsCards from '../../ui/dashboard/stats-cards';
import { Suspense } from 'react';
import { RevenueChartSkeleton } from '@/app/ui/skeletons';
import CardWrapper from '@/app/ui/dashboard/cards';
import { CardsSkeleton } from '@/app/ui/skeletons';



type Revenue = { month: string; revenue: number };
type Invoice = { id: string; name: string; email: string; amount: number };
type Stat = { label: string; value: string | number };

export default async function DashboardPage() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  // Fetch revenue data
  const revenueDocs = await db.collection("revenue").find({}).toArray();
  const revenue: Revenue[] = revenueDocs.map(doc => ({
    month: doc.month,
    revenue: doc.revenue,
  }));

  // Latest invoices
  const invoicesDocs = await db.collection("invoices").find({}).toArray();
  const invoices: Invoice[] = invoicesDocs.map(doc => ({
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    amount: doc.amount,
  }));

  // Stats cards
  const stats = [
    { label: 'Collected', value: '$1,106.36' },
    { label: 'Pending', value: '$1,339.11' },
    { label: 'Total Invoices', value: 15 },
    { label: 'Total Customers', value: 8 },
  ];

  return (
    <div className="p-8">
      <StatsCards stats={stats} />

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2 bg-white rounded-lg p-6 shadow">
          <RevenueChart revenue={revenue} />
        </div>
        <div className="bg-white rounded-lg p-6 shadow">
          <LatestInvoices invoices={invoices} />
        </div>
        <Suspense fallback={<CardsSkeleton />}>
  <CardWrapper />
</Suspense>
      </div>
    </div>
  );
}










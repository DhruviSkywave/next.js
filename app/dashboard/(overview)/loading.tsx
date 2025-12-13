//loading.tsx now applies only to the overview page.
//Other pages (invoices, customers) are unaffected.

import DashboardSkeleton from '@/app/ui/skeletons';
 
export default function Loading() {
  return <DashboardSkeleton />;
}
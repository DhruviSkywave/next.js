// This file contains placeholder data that you'll be replacing with real data in the Data Fetching chapter:
// https://nextjs.org/learn/dashboard-app/fetching-data
export const customers = [
  {
    id: '1',
    name: 'Acme Corporation',
    email: 'info@acme.com',
    image_url: '/customers/acme.png',
  },
  {
    id: '2',
    name: 'Globex Corporation',
    email: 'contact@globex.com',
    image_url: '/customers/globex.png',
  }
];

export const invoices = [
  {
    customer_id: '1',
    amount: 300,
    status: 'pending',
    date: '2023-04-01',
  },
  {
    customer_id: '2',
    amount: 1200,
    status: 'paid',
    date: '2023-03-15',
  }
];

export const revenue = [
  { month: 'Jan', revenue: 5000 },
  { month: 'Feb', revenue: 3000 },
  { month: 'Mar', revenue: 4000 },
];


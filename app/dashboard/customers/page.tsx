import clientPromise from '../../lib/mongodb';

type Customer = {
  id: string;
  name: string;
  email: string;
};

export default async function CustomersPage() {
  const client = await clientPromise;
  const db = client.db('myDatabase');

  // Fetch all customers
  const customersDocs = await db.collection('customers').find({}).toArray();
  const customers: Customer[] = customersDocs.map(doc => ({
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
  }));

  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold mb-4">Customers</h1>
      <ul className="space-y-2">
        {customers.map(c => (
          <li key={c.id}>
            {c.name} – {c.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

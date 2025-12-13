import clientPromise from "./mongodb";
export async function fetchFilteredInvoices(query: string, currentPage: number) {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const ITEMS_PER_PAGE = 6;

  const searchFilter = {
    $or: [
      { name: { $regex: query, $options: "i" } },
      { email: { $regex: query, $options: "i" } },
      { status: { $regex: query, $options: "i" } },
    ],
  };

  const invoices = await db
    .collection("invoices")
    .find(query ? searchFilter : {})
    .sort({ date: -1 })
    .skip((currentPage - 1) * ITEMS_PER_PAGE)
    .limit(ITEMS_PER_PAGE)
    .toArray();

  return invoices.map((inv) => ({
    id: inv._id.toString(),
    amount: Number(inv.amount),
    status: inv.status,
    date: inv.date,
    customer: {
      name: inv.name,
      email: inv.email,
      image_url: "/placeholder.png", // your DB has no image
    },
  }));
}



export async function getLatestInvoices() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const invoicesFromDb = await db
    .collection("invoices")
    .find({})
    .sort({ date: -1 })
    .limit(5)
    .toArray();

  return invoicesFromDb.map(inv => ({
    id: inv._id.toString(),
    customer: inv.customer,
    amount: Number(inv.amount),
    status: inv.status,
    date: inv.date ? new Date(inv.date).toISOString() : "",
  }));
}

export async function getTotalPaidInvoices() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const total = await db.collection("invoices").aggregate([
    { $match: { status: "paid" } },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]).toArray();

  return total[0]?.total || 0;
}

export async function getTotalPendingInvoices() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const total = await db.collection("invoices").aggregate([
    { $match: { status: "pending" } },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]).toArray();

  return total[0]?.total || 0;
}
export async function getInvoiceCount() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  return await db.collection("invoices").countDocuments();
}


export async function getInvoicesCount(query: string) {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const searchFilter = {
    $or: [
      { name: { $regex: query, $options: "i" } },
      { email: { $regex: query, $options: "i" } },
      { status: { $regex: query, $options: "i" } },
    ],
  };

  return await db
    .collection("invoices")
    .countDocuments(query ? searchFilter : {});
}



export async function getCustomerCount() {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  return await db.collection("customers").countDocuments();
}
export async function getRevenue() {
  return [
    { month: "Jan", revenue: 1000 },
    { month: "Feb", revenue: 1200 },
    { month: "Mar", revenue: 900 },
    { month: "Apr", revenue: 1100 },
  ];
}

export async function fetchCardData() {
  const totalPaidInvoices = await getTotalPaidInvoices();
  const totalPendingInvoices = await getTotalPendingInvoices();
  const numberOfInvoices = await getInvoiceCount();
  const numberOfCustomers = await getCustomerCount();

  return {
    totalPaidInvoices,
    totalPendingInvoices,
    numberOfInvoices,
    numberOfCustomers,
  };
}

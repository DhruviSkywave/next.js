import bcrypt from "bcrypt";
import clientPromise from "@/app/lib/data"; // your MongoDB client
import { users, customers, invoices, revenue } from "../lib/placeholder-data";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(); // default database from MONGODB_URI

    // ---------- Seed Users ----------
    const userDocs = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    await db.collection("users").insertMany(userDocs, { ordered: false }).catch(() => {});

    // ---------- Seed Customers ----------
    await db.collection("customers").insertMany(customers, { ordered: false }).catch(() => {});

    // ---------- Seed Invoices ----------
    await db.collection("invoices").insertMany(invoices, { ordered: false }).catch(() => {});

    // ---------- Seed Revenue ----------
    await db.collection("revenue").insertMany(revenue, { ordered: false }).catch(() => {});

    return new Response(JSON.stringify({ message: "Database seeded successfully" }), {
      status: 200,
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
    });
  }
}

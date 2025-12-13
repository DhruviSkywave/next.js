import { MongoClient } from "mongodb";
import "dotenv/config"; // loads .env.local automatically

async function test() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.log("No MongoDB URI found in .env.local");
    return;
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
  } finally {
    await client.close();
  }
}

test();

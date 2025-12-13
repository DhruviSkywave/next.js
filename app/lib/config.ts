import { MongoClient, MongoClientOptions } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

// Ensure env var exists (fixes TS error: string | undefined)
if (!process.env.MONGODB_URI) {
  throw new Error("❌ MONGODB_URI is not defined in environment variables.");
}

const uri: string = process.env.MONGODB_URI;

const options: MongoClientOptions = {
  appName: "devrel.vercel.integration",
  maxIdleTimeMS: 5000,
};

// Create MongoClient safely
const client = new MongoClient(uri, options);

// Attach to Vercel for proper cleanup
attachDatabasePool(client);

// Export module-scoped client
export default client;
 
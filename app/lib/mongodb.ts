// import client from "./config";


// export async function checkMongoConnection() {
//   try {
//     await client.connect();
//     await client.db("admin").command({ ping: 1 });
//     return true;
//   } catch (err) {
//     console.log(err);
//     return false;
//   }
// }

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  // allow globalThis._mongoClientPromise to exist
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!globalThis._mongoClientPromise) {
  client = new MongoClient(uri, options);
  globalThis._mongoClientPromise = client.connect();
}

clientPromise = globalThis._mongoClientPromise;

export default clientPromise;


 
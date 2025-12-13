import clientPromise from "./mongodb";
import { ObjectId } from "mongodb";
export type User = {
  _id: ObjectId;
  name: string;
};

export async function getUsers(): Promise<User[]> {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  // Fetch all users
  const users = await db.collection<User>("users").find().toArray();

  // Remove duplicates by name
  const uniqueUsersMap = new Map<string, User>();
  users.forEach((user) => {
    if (!uniqueUsersMap.has(user.name)) {
      uniqueUsersMap.set(user.name, user);
    }
  });

  return Array.from(uniqueUsersMap.values());
}

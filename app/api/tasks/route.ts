// import { NextResponse } from "next/server";
// import { getTasks, createTask } from "@/app/lib/data";
// import { toggleTask, deleteTask } from "@/app/lib/data";


// export async function GET() {
//   const tasks = await getTasks();
//   return NextResponse.json(tasks);
// }

// export async function POST(req: Request) {
//   const { title } = await req.json();
//   const newTask = await createTask(title);
//   return NextResponse.json(newTask);
// }

// export async function PATCH(req: Request) {
//   const { id, completed } = await req.json();
//   await toggleTask(id, completed);
//   return NextResponse.json({ success: true });
// }

// export async function DELETE(req: Request) {
//   const { id } = await req.json();
//   await deleteTask(id);
//   return NextResponse.json({ success: true });
// }







// import clientPromise from "../../lib/mongodb";
// import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const client = await clientPromise;
//     const db = client.db("myDatabase");

//     // Insert sample users
//     const users = [
//       { name: "Alice" },
//       { name: "Bob" },
//       { name: "Charlie" },
//     ];

//     await db.collection("users").insertMany(users);

//     return NextResponse.json({ message: "Sample data inserted!" });
//   } catch (error) {
//     return NextResponse.json({ error: (error as Error).message });
//   }
// }





// import clientPromise from "../../lib/mongodb";
// import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const client = await clientPromise;
//     const db = client.db("myDatabase");

//     const users = ["Alice", "Bob", "Charlie"];

//      for (const name of users) {
//       await db.collection("users").updateOne(
//         { name },           // check if this user already exists
//         { $set: { name } }, // if not, insert
//         { upsert: true }    // insert if doesn't exist
//       );
//     }

//     return NextResponse.json({ message: "Sample data inserted safely!" });
//   } catch (error) {
//     return NextResponse.json({ error: (error as Error).message });
//   }
// }


import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";

export async function POST(request: Request) {
  try {
    const { listId, taskId, title, expireDate } = await request.json();

    if (!listId || !taskId) {
      return NextResponse.json({ success: false, message: "Missing Data" }, { status: 400 });
    }

    await ConnectToDatabase();

    const result = await Task.updateOne(
      { _id: listId, "tasks._id": taskId },
      { $set: { "tasks.$.title": title, "tasks.$.expireDate": expireDate } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Updated Successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

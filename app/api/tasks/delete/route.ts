import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";

export async function POST(request: Request) {
  try {
    const { id, taskTitle } = await request.json();

    if (!id || !taskTitle) {
      return NextResponse.json({ success: false, message: "Missing Data" }, { status: 400 });
    }

    await ConnectToDatabase();

    const result = await Task.updateOne(
      { _id: id },
      { $pull: { tasks: { title: taskTitle } } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Task deleted" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

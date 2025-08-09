import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";

export async function POST(request: Request) {
  try {
    const { id, task } = await request.json();

    if (!id || !task?.title || !task?.expireDate) {
      return NextResponse.json(
        { success: false, message: "Missing fields" },
        { status: 400 }
      );
    }

    await ConnectToDatabase();

    const newTask = {
      title: task.title,
      completed: !!task.completed,
      expireDate: new Date(task.expireDate),
      color: "#ffffff"
    };

    const updated = await Task.updateOne(
      { _id: id },
      { $push: { tasks: newTask } }
    );

    if (updated.modifiedCount === 0) {
      return NextResponse.json({ success: false, message: "No list found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

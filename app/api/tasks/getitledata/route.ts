import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();

  try {
    await ConnectToDatabase();

    const tasksDoc = await Task.findOne({ email });

    if (!tasksDoc) {
      return NextResponse.json({ success: true, data: [] });
    }

    // Attach listId to each task
    const tasksWithListId = tasksDoc.tasks.map((task: any) => ({
      ...task.toObject(),
      listId: tasksDoc._id.toString(), // 👈 attach parent _id as listId
    }));

    return NextResponse.json({
      success: true,
      data: tasksWithListId,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      success: false,
      message: "Failed to get data",
    });
  }
}

import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";

export async function POST(request: Request) {
  try {
    const { listId, taskId, color, fontWeight, textcolor, bgt } =
      await request.json();

    if (!listId || !taskId) {
      return NextResponse.json(
        { success: false, message: "Missing Data" },
        { status: 400 }
      );
    }

    await ConnectToDatabase();

    const updateData: any = {};
    if (color !== undefined) updateData["tasks.$.color"] = color;
    if (fontWeight !== undefined) updateData["tasks.$.fontWeight"] = fontWeight;
    if (textcolor !== undefined) updateData["tasks.$.textcolor"] = textcolor;
    if (bgt !== undefined) updateData["tasks.$.bgt"] = bgt;

    const result = await Task.updateOne(
      { _id: listId, "tasks._id": taskId },
      { $set: updateData }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Task style updated successfully.",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

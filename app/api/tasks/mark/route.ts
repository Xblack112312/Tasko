// /api/tasks/mark-completed/route.ts
import { NextResponse } from "next/server";
import ConnectToDatabase from "@/lib/database";
import Task from "@/models/Task";
import config from "@/lib/config";
import { Resend } from "resend";
import TaskCompletedEmail from "@/app/email/FinishTask";

export async function POST(request: Request) {
  try {
    const { listId, taskId, value, email, username } = await request.json();

    if (!listId || !taskId || !email) {
      return NextResponse.json(
        { success: false, message: "Missing Data" },
        { status: 400 }
      );
    }

    await ConnectToDatabase();
    const resend = new Resend(config.env.resendapi);

    const result = await Task.updateOne(
      { _id: listId, "tasks._id": taskId },
      { $set: { "tasks.$.completed": value } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json(
        { success: false, message: "Task not found" },
        { status: 404 }
      );
    }

    if (value) {
      await resend.emails.send({
        from: "Tasko Teaqm <tasko@contactmohamed.online>",
        to: email,
        subject: `🎯 Good job ${username}! You completed a task.`,
        react: TaskCompletedEmail({
          userFirstname: username || "there",
        }),
      });
    }

    return NextResponse.json({
      success: true,
      message: "Marked as completed, & Please Check Your Email",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

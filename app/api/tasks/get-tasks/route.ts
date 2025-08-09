import { NextResponse } from "next/server";
import ConenctToDatabase from "@/lib/database";
import Task from "@/models/Task";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ success: false, message: "Email is not found" }, { status: 404 });
    }

    await ConenctToDatabase();

    const tasks = await Task.find({ email });

    return NextResponse.json({ success: true, tasks }, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "There was a problem. Try again" }, { status: 500 });
  }
}

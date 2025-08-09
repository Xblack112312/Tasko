import ConenctToDatabase from "@/lib/database";
import Task from "@/models/Task";
import { NextResponse } from "next/server";


export async function POST(request: Request) {
    const { TaskId } = await request.json();

    try {
        
        await ConenctToDatabase();

        if (!TaskId) {
            return NextResponse.json({ success: false, message: "please enter userId to delete category" }, { status: TaskId })
        }

        await Task.findByIdAndDelete(TaskId)

        return NextResponse.json({ success: true, message: "Category Deleted Successfully" }, { status: 201 })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, message: "There was something wrong..." }, { status: 502 })
    }
}
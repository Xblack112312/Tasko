import ConenctToDatabase from "@/lib/database";
import Task from "@/models/Task";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        
        const { name, email } = await request.json();

        if (!name || !email) {
            return NextResponse.json({ success: false, message: "Missing Data." }, { status: 404 })
        }

        await ConenctToDatabase()

        const task = new Task({
            name: name,
            tasks: [],
            email: email
        })

        await task.save()

        return NextResponse.json({ success: true, message: "Task Created Successfully" }, { status: 201 })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, messgae: "There was something wrong" }, { status: 502 })
    }
}
import ConenctToDatabase from "@/lib/database";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { Resend } from "resend"
import config from "@/lib/config";
import { WelcomeEmail } from "@/app/email/WelcomeEmail";

export async function POST(request: Request) {
  const { name, email, password } = await request.json();

  try {
    
      await ConenctToDatabase();
      const resend = new Resend(config.env.resendapi)

    const user = await User.findOne({ email });

    if (user) {
      return NextResponse.json(
        { success: false, message: "Sorry but User Already Exist." },
        { status: 401 }
      );
    }

    const salt = 10;
    const isValidPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: isValidPassword,
    });

    await newUser.save();

    await resend.emails.send({
      from: "Tasko Team <tasko@contactmohamed.online>",
      to: email,
      subject: `Welcome ${name} To Tasko.`,
      react: WelcomeEmail({ userFirstname: name }),
    });

    return NextResponse.json(
      { success: true, error: "Sign up process is successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "sorry, There was something wrong please try again",
      },
      { status: 502 }
    );
  }
}

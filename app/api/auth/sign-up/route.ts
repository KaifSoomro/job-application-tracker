import { NextRequest, NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import connectDB from "@/lib/db";
import { User } from "@/models/index";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        {
          status: 400,
        },
      );
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User already exists",
        },
        {
          status: 400,
        },
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 8 characters long",
        },
        {
          status: 400,
        },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Sign up successful",
      },
      {
        status: 201,
      },
    );
  } catch (err) {
    console.log("Sign-Up Error: ",err);
    
    return NextResponse.json(
      {
        success: false,
        message: "Internal Server error in Sign Up Route",
      },
      {
        status: 500,
      },
    );
  }
}

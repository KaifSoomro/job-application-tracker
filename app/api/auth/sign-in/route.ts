import { NextRequest, NextResponse } from "next/server";

import jwt from "jsonwebtoken";

import connectDB from "@/lib/db";
import { User } from "@/models/index";
import bcrypt from "bcryptjs";
import { initializeUserBoard } from "@/lib/init-user-board";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        {
          status: 400,
        },
      );
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Account not found. Please sign up first.",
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
          message: "Password must be at least 8 characters long.",
        },
        {
          status: 400,
        },
      );
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        {
          status: 400,
        },
      );
    }

    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" },
    );

    const response = NextResponse.json({
      success: true,
      message: "Sign In successful.",
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    await initializeUserBoard(existingUser._id);

    return response;
  } catch (err) {
    console.log("Sign-In Error: ", err);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server error in Sign In Route",
      },
      {
        status: 500,
      },
    );
  }
}

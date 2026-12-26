
import { cookies } from "next/headers";
import { connection } from "next/server";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/db";
import User from "@/models/User";

interface JwtPayload {
  userId: string;
}

export default async function getUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    await connection();

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtPayload;

    await connectDB();

    const user = await User.findById(decoded.userId)
      .select("-password")
      .lean();

    if (!user) {
      return null;
    }

    return {
      ...user,
      _id: user._id.toString(),
    };
  } catch (error) {
    console.error("Get User Error:", error);
    return null;
  }
}

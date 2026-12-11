import { connectDB } from "@/lib/db";
import { auth } from "@/lib/firebaseAdmin";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, idToken } = await req.json();
    if (
      typeof name != "string" ||
      !name.trim() ||
      typeof idToken != "string" ||
      !idToken
    ) {
      return NextResponse.json(
        { message: "Valid name and ID token are required" },
        { status: 400 },
      );
    }

    let decodedToken;

    try {
      decodedToken = await auth.verifyIdToken(idToken);
    } catch {
      return NextResponse.json(
        { message: "Invalid or expired authentication token" },
        { status: 401 },
      );
    }

    const { uid, email } = decodedToken;

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 },
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ firebaseUid: uid });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 },
      );
    }

    const newUser = await User.create({
      name: name.trim(),
      email,
      firebaseUid: uid,
    });

    return NextResponse.json(
      { message: "User created successfully", uid: newUser.firebaseUid },
      { status: 201 },
    );
  } catch (error) {
    console.log("Signup API error:", error);

    if (
      typeof error === "object" &&
      error != null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

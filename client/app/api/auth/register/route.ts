import { z } from "zod";
import { NextResponse } from "next/server";
import * as bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = z
      .object({
        email: z.string().trim().email().max(254).toLowerCase(),
        name: z.string().trim().min(1).max(80).optional(),
        password: z
          .string()
          .min(10)
          .refine((v) => Buffer.byteLength(v) <= 72),
      })
      .safeParse(body);
    if (!parsed.success)
      return NextResponse.json(
        {
          message:
            "Enter a valid email and a password of at least 10 characters (up to 72 bytes).",
        },
        { status: 400 },
      );
    const { name, email, password } = parsed.data;
    // Check if user already exists
    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { message: "An account with this email already exists" },
        { status: 409 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await db.user.create({
      data: {
        email,
        name: name ?? null,
        hashedPassword,
        role: "STUDENT",
      },
      select: { id: true, email: true, role: true },
    });

    return NextResponse.json(
      { message: "Account created successfully", user },
      { status: 201 },
    );
  } catch (error) {
    console.error("[REGISTER_ERROR]", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

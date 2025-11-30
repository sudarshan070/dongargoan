import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { User } from "@/models";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

const LoginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});

export async function POST(req: Request) {
    try {
        // Connect to DB to ensure it's working, but auth is via Env vars
        await dbConnect();

        const body = await req.json();
        const { username, password } = LoginSchema.parse(body);

        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPassword = process.env.ADMIN_PASSWORD;
        const jwtSecret = process.env.JWT_SECRET;

        if (!adminUsername || !adminPassword || !jwtSecret) {
            console.error("Admin credentials or JWT secret not set in environment variables");
            return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
        }

        // Check credentials directly against env vars
        if (username !== adminUsername || password !== adminPassword) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // Create token
        const token = jwt.sign(
            { userId: "admin-static-id", username: adminUsername, role: "admin" },
            process.env.JWT_SECRET!,
            { expiresIn: "1d" }
        );

        const response = NextResponse.json({ success: true });
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 86400, // 1 day
            path: "/",
        });

        return response;
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

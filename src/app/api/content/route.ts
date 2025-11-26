import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Content } from "@/models";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

async function isAuthenticated() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");
    if (!token) return false;
    try {
        jwt.verify(token.value, process.env.JWT_SECRET!);
        return true;
    } catch {
        return false;
    }
}

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const section = searchParams.get("section");

        if (section) {
            const content = await Content.findOne({ section });
            return NextResponse.json(content || {});
        }

        const contents = await Content.find({});
        return NextResponse.json(contents);
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        if (!(await isAuthenticated())) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { section, title, title2, subtitle, subtitle2, body: contentBody, body2, images, metadata } = body;

        const content = await Content.findOneAndUpdate(
            { section },
            { title, title2, subtitle, subtitle2, body: contentBody, body2, images, metadata },
            { new: true, upsert: true }
        );

        return NextResponse.json(content);
    } catch (error) {
        console.error("Content update error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

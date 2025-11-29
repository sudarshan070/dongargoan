import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Scheme } from "@/models";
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
        const slug = searchParams.get("slug");

        if (slug) {
            const scheme = await Scheme.findOne({ slug });
            return NextResponse.json(scheme || {});
        }

        const schemes = await Scheme.find({});
        return NextResponse.json(schemes);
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

        // Handle bulk creation
        if (Array.isArray(body)) {
            const schemes = await Scheme.insertMany(body);
            return NextResponse.json(schemes);
        }

        const scheme = await Scheme.create(body);
        return NextResponse.json(scheme);
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        if (!(await isAuthenticated())) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { _id, ...updateData } = body;
        const scheme = await Scheme.findByIdAndUpdate(_id, updateData, { new: true });
        return NextResponse.json(scheme);
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        if (!(await isAuthenticated())) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ error: "ID required" }, { status: 400 });
        }

        await Scheme.findByIdAndDelete(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

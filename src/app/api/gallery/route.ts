import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Gallery } from "@/models";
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

export async function GET() {
    try {
        await dbConnect();
        const galleries = await Gallery.find({}).sort({ createdAt: -1 });
        return NextResponse.json(galleries);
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
        const gallery = await Gallery.create(body);
        return NextResponse.json(gallery);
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

        await Gallery.findByIdAndDelete(id);
        return NextResponse.json({ success: true });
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
        const { id, image } = body;

        if (!id || !image || !image.url) {
            return NextResponse.json({ error: "ID and Image URL required" }, { status: 400 });
        }

        const gallery = await Gallery.findByIdAndUpdate(
            id,
            { $push: { images: image } },
            { new: true }
        );

        return NextResponse.json(gallery);
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        if (!(await isAuthenticated())) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();
        const { id, imageUrl } = body;

        if (!id || !imageUrl) {
            return NextResponse.json({ error: "ID and Image URL required" }, { status: 400 });
        }

        const gallery = await Gallery.findByIdAndUpdate(
            id,
            { $pull: { images: { url: imageUrl } } },
            { new: true }
        );

        return NextResponse.json(gallery);
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

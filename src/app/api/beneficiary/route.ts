import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Beneficiary } from "@/models";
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
        const category = searchParams.get("category");

        const query = category ? { category } : {};
        const beneficiaries = await Beneficiary.find(query);
        return NextResponse.json(beneficiaries);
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
        const beneficiary = await Beneficiary.create(body);
        return NextResponse.json(beneficiary);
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

        await Beneficiary.findByIdAndDelete(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

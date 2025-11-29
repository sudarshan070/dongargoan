import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Complaint } from "@/models";

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const { name, mobile, category, description } = body;

        if (!name || !mobile || !category || !description) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }

        const complaint = await Complaint.create({
            name,
            mobile,
            category,
            description,
        });

        return NextResponse.json(complaint, { status: 201 });
    } catch (error) {
        console.error("Complaint creation error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function GET() {
    try {
        await dbConnect();
        const complaints = await Complaint.find({}).sort({ createdAt: -1 });
        return NextResponse.json(complaints);
    } catch (error) {
        console.error("Complaint fetch error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const { id, status } = body;

        if (!id || !status) {
            return NextResponse.json({ error: "ID and status are required" }, { status: 400 });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!complaint) {
            return NextResponse.json({ error: "Complaint not found" }, { status: 404 });
        }

        return NextResponse.json(complaint);
    } catch (error) {
        console.error("Complaint update error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

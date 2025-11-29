import { NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";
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

export async function POST(req: Request) {
    try {
        if (!(await isAuthenticated())) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Upload to Cloudinary
        const filename = file.name.replace(/\s+/g, "_"); // Sanitize filename
        console.log("Starting upload for:", filename);

        try {
            const fileUrl = await uploadToCloudinary(buffer, filename);
            console.log("Upload successful:", fileUrl);
            return NextResponse.json({ url: fileUrl });
        } catch (uploadError) {
            console.error("Cloudinary upload failed:", uploadError);
            return NextResponse.json({
                error: "Upload failed",
                details: uploadError instanceof Error ? uploadError.message : String(uploadError)
            }, { status: 500 });
        }
    } catch (error) {
        console.error("Upload route error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

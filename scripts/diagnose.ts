import mongoose from "mongoose";
import { User } from "../src/models";

const MONGODB_URI = "mongodb://127.0.0.1:27017/grampanchayat";

async function diagnose() {
    console.log("Attempting to connect to MongoDB at:", MONGODB_URI);
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("✅ Connected to MongoDB successfully.");

        const userCount = await User.countDocuments();
        console.log(`Found ${userCount} users in the database.`);

        const admin = await User.findOne({ username: "admin" });
        if (admin) {
            console.log("✅ Admin user found.");
        } else {
            console.log("❌ Admin user NOT found.");
        }

        process.exit(0);
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB:", error);
        process.exit(1);
    }
}

diagnose();

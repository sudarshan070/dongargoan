import mongoose from "mongoose";
import dotenv from "dotenv";

// Load env vars from .env file
dotenv.config({ path: '.env' });

const MONGODB_URI = process.env.MONGODB_URI;

async function testConnection() {
    if (!MONGODB_URI) {
        console.error("❌ MONGODB_URI is not defined in .env");
        process.exit(1);
    }

    console.log("Attempting to connect to MongoDB Atlas...");
    // Mask the password in logs
    console.log("URI:", MONGODB_URI.replace(/:([^:@]+)@/, ":****@"));

    try {
        await mongoose.connect(MONGODB_URI);
        console.log("✅ Connected to MongoDB Atlas successfully!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB Atlas:", error);
        process.exit(1);
    }
}

testConnection();

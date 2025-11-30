import dbConnect from "../src/lib/db";
import { User } from "../src/models";
import bcrypt from "bcryptjs";
// dotenv removed as we pass env vars inline

async function seed() {
    try {
        await dbConnect();

        const username = process.env.ADMIN_USERNAME || "admin";
        const password = process.env.ADMIN_PASSWORD || "adminsaygoan@123";

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            console.log("Admin user already exists");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            username,
            password: hashedPassword,
        });

        console.log("Admin user created successfully");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
}

seed();

import dotenv from "dotenv";
import mongoose from "mongoose";
import crypto from "crypto";
import Task from "../models/taskModel.js";
import User from "../models/userModel.js";

dotenv.config();

const getSeedValue = (envKey, fallback) => {
    const value = process.env[envKey];
    return value && value.trim() ? value.trim() : fallback;
};

const randomPassword = () => crypto.randomBytes(12).toString("base64url");

const connect = async() => {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected");
};

const seed = async() => {
    await connect();

    await Task.deleteMany({});
    await User.deleteMany({});

    const adminEmail = getSeedValue("SEED_ADMIN_EMAIL", "seed-admin@local.test");
    const memberEmail = getSeedValue("SEED_MEMBER_EMAIL", "seed-member@local.test");
    const adminPassword = getSeedValue("SEED_ADMIN_PASSWORD", randomPassword());
    const memberPassword = getSeedValue("SEED_MEMBER_PASSWORD", randomPassword());

    const admin = await User.create({
        name: "System Admin",
        title: "Project Owner",
        role: "Administrator",
        email: adminEmail,
        password: adminPassword,
        isAdmin: true,
    });

    const member = await User.create({
        name: "Sample Member",
        title: "Software Engineer",
        role: "Developer",
        email: memberEmail,
        password: memberPassword,
        isAdmin: false,
    });

    await Task.insertMany([{
            title: "Set up authentication flow",
            stage: "todo",
            priority: "high",
            date: new Date(),
            team: [admin._id, member._id],
            assets: [],
            subTasks: [
                { title: "Create login form", date: new Date(), tag: "frontend" },
            ],
            activities: [{
                type: "assigned",
                activity: "Initial task seeded for local development.",
                by: admin._id,
                date: new Date(),
            }, ],
            isTrashed: false,
        },
        {
            title: "Build tasks API integration",
            stage: "in progress",
            priority: "medium",
            date: new Date(),
            team: [member._id],
            assets: [],
            subTasks: [
                { title: "Implement board view fetch", date: new Date(), tag: "api" },
            ],
            activities: [{
                type: "in progress",
                activity: "Working on backend and frontend task sync.",
                by: member._id,
                date: new Date(),
            }, ],
            isTrashed: false,
        },
        {
            title: "Verify completed state",
            stage: "completed",
            priority: "low",
            date: new Date(),
            team: [admin._id],
            assets: [],
            subTasks: [],
            activities: [{
                type: "completed",
                activity: "Seeded completed task for dashboard validation.",
                by: admin._id,
                date: new Date(),
            }, ],
            isTrashed: false,
        },
    ]);

    console.log("Seed complete");
    console.log("Seed users created using environment values (credentials are not printed).");

    await mongoose.connection.close();
};

const clear = async() => {
    await connect();

    await Task.deleteMany({});
    await User.deleteMany({});

    console.log("Database cleared");
    await mongoose.connection.close();
};

const arg = process.argv[2];

if (arg === "--clear") {
    clear().catch((error) => {
        console.error("Clear failed:", error.message);
        process.exit(1);
    });
} else {
    seed().catch((error) => {
        console.error("Seed failed:", error.message);
        process.exit(1);
    });
}
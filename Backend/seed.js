import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User } from "./models/user.model.js";

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing users (optional, let's keep it clean or just insert)
        // await User.deleteMany({});
        
        const hashedPassword = await bcrypt.hash("password123", 10);

        const users = [
            {
                fullname: "Alice Student",
                email: "alice@example.com",
                phoneNumber: "1234567890",
                password: hashedPassword,
                pancard: "ABCDE1234F",
                adharcard: "123456789012",
                role: "Student",
                profile: {
                    bio: "A passionate software engineering student.",
                    skills: ["React", "Node.js", "MongoDB"],
                }
            },
            {
                fullname: "Bob Student",
                email: "bob@example.com",
                phoneNumber: "0987654321",
                password: hashedPassword,
                pancard: "FGHIJ5678K",
                adharcard: "987654321098",
                role: "Student",
                profile: {
                    bio: "Computer science student looking for internships.",
                    skills: ["Python", "Django", "SQL"],
                }
            },
            {
                fullname: "Charlie Recruiter",
                email: "charlie@company.com",
                phoneNumber: "1122334455",
                password: hashedPassword,
                pancard: "KLMNO9012P",
                adharcard: "112233445566",
                role: "Recruiter",
                profile: {
                    bio: "Tech Recruiter at a top startup.",
                    skills: ["Hiring", "Communication"],
                }
            },
            {
                fullname: "Diana Recruiter",
                email: "diana@enterprise.com",
                phoneNumber: "6677889900",
                password: hashedPassword,
                pancard: "PQRST3456U",
                adharcard: "998877665544",
                role: "Recruiter",
                profile: {
                    bio: "Senior HR Manager.",
                    skills: ["Management", "Sourcing"],
                }
            }
        ];

        for (const user of users) {
            const existingUser = await User.findOne({ email: user.email });
            if (!existingUser) {
                await User.create(user);
                console.log(`Created user: ${user.fullname} (${user.role})`);
            } else {
                console.log(`User already exists: ${user.email}`);
            }
        }

        console.log("Seeding complete!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();

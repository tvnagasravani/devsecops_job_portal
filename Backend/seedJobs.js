import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/user.model.js";
import { Company } from "./models/company.model.js";
import { Job } from "./models/job.model.js";

dotenv.config();

const seedJobsAndCompanies = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding companies and jobs...");

        // Get existing recruiters
        const recruiters = await User.find({ role: "Recruiter" });
        if (recruiters.length === 0) {
            console.error("No recruiters found in the database. Run seed.js first.");
            process.exit(1);
        }

        const charlieId = recruiters.find(r => r.email === "charlie@company.com")?._id || recruiters[0]._id;
        const dianaId = recruiters.find(r => r.email === "diana@enterprise.com")?._id || recruiters[1 % recruiters.length]._id;

        const companyData = [
            { name: "Google", description: "Search engine giant.", website: "https://google.com", location: "Mountain View, CA", userId: charlieId },
            { name: "Meta", description: "Social media and VR.", website: "https://meta.com", location: "Menlo Park, CA", userId: dianaId },
            { name: "Amazon", description: "E-commerce and cloud computing.", website: "https://amazon.com", location: "Seattle, WA", userId: charlieId },
            { name: "Netflix", description: "Streaming entertainment service.", website: "https://netflix.com", location: "Los Gatos, CA", userId: dianaId },
            { name: "Apple", description: "Consumer electronics and software.", website: "https://apple.com", location: "Cupertino, CA", userId: charlieId },
            { name: "Microsoft", description: "Software, hardware, and cloud.", website: "https://microsoft.com", location: "Redmond, WA", userId: dianaId },
            { name: "Tesla", description: "Electric vehicles and clean energy.", website: "https://tesla.com", location: "Austin, TX", userId: charlieId },
            { name: "Spotify", description: "Audio streaming and media services.", website: "https://spotify.com", location: "Stockholm, Sweden", userId: dianaId },
            { name: "Airbnb", description: "Online marketplace for lodging.", website: "https://airbnb.com", location: "San Francisco, CA", userId: charlieId },
            { name: "Uber", description: "Mobility as a service provider.", website: "https://uber.com", location: "San Francisco, CA", userId: dianaId },
            { name: "Stripe", description: "Financial infrastructure platform.", website: "https://stripe.com", location: "San Francisco, CA", userId: charlieId },
            { name: "SpaceX", description: "Spacecraft manufacturer and launch provider.", website: "https://spacex.com", location: "Hawthorne, CA", userId: dianaId },
        ];

        console.log("Creating companies...");
        const createdCompanies = [];
        for (const company of companyData) {
            const existing = await Company.findOne({ name: company.name });
            if (!existing) {
                const created = await Company.create(company);
                createdCompanies.push(created);
                console.log(`Created company: ${created.name}`);
            } else {
                createdCompanies.push(existing);
                console.log(`Company already exists: ${existing.name}`);
            }
        }

        const jobTitles = [
            "Frontend Developer", "Backend Engineer", "Full Stack Developer", "Data Scientist", 
            "DevOps Engineer", "Machine Learning Engineer", "Product Manager", "UX Designer",
            "iOS Developer", "Android Developer", "Cloud Architect", "Security Specialist"
        ];
        
        const jobTypes = ["Full Time", "Part Time", "Contract", "Internship"];
        const locations = ["Remote", "New York, NY", "San Francisco, CA", "London, UK", "Berlin, Germany", "Bangalore, India", "Toronto, Canada"];

        console.log("Creating jobs...");
        for (let i = 0; i < 30; i++) {
            const randomCompany = createdCompanies[Math.floor(Math.random() * createdCompanies.length)];
            const randomTitle = jobTitles[Math.floor(Math.random() * jobTitles.length)];
            const randomType = jobTypes[Math.floor(Math.random() * jobTypes.length)];
            const randomLocation = locations[Math.floor(Math.random() * locations.length)];
            const randomExp = Math.floor(Math.random() * 5) + 1; // 1 to 5 years
            const randomPos = Math.floor(Math.random() * 5) + 1; // 1 to 5 positions
            const randomSalaryNum = Math.floor(Math.random() * 100) + 50; // 50 to 150
            const salaryString = `${randomSalaryNum},000 - ${randomSalaryNum + 30},000 USD`;

            const jobData = {
                title: `${randomTitle} (${randomCompany.name})`,
                description: `We are looking for a highly skilled ${randomTitle} to join our amazing team at ${randomCompany.name}.`,
                requirements: ["JavaScript", "React", "Node.js", "Problem Solving", "Teamwork"].slice(0, Math.floor(Math.random() * 3) + 2),
                salary: salaryString,
                experienceLevel: randomExp,
                location: randomLocation,
                jobType: randomType,
                position: randomPos,
                company: randomCompany._id,
                created_by: randomCompany.userId
            };

            await Job.create(jobData);
        }
        
        console.log("Successfully created 30 random jobs!");

        process.exit(0);
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedJobsAndCompanies();

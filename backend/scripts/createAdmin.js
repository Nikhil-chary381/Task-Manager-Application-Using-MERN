import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Get admin details from command line arguments or use defaults
    const name = process.argv[2] || "Admin User";
    const email = process.argv[3] || "admin@example.com";
    const password = process.argv[4] || "admin123";

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      if (existingAdmin.role === "admin") {
        console.log("Admin user already exists with this email!");
        process.exit(0);
      } else {
        // Update existing user to admin
        existingAdmin.role = "admin";
        await existingAdmin.save();
        console.log("Existing user updated to admin!");
        console.log(`Email: ${email}`);
        console.log(`Password: (use your existing password)`);
        process.exit(0);
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin user
    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin"
    });

    console.log("\n✅ Admin user created successfully!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`Name: ${admin.name}`);
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${password}`);
    console.log(`Role: ${admin.role}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\nYou can now login with these credentials.");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();


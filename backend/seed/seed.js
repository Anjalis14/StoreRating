import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Store.deleteMany({}), Rating.deleteMany({})]);

  const password = await bcrypt.hash("password123", 10);
  const [admin, owner, user] = await User.create([
    { name: "Admin One", email: "admin@example.com", password, role: "admin" },
    { name: "Owner One", email: "owner@example.com", password, role: "owner" },
    { name: "User One", email: "user@example.com", password, role: "user" }
  ]);

  const store = await Store.create({ name: "Sunrise Café", description: "Coffee & snacks", owner: owner._id });
  console.log("Seeded users and store:");
  console.log({ admin: admin.email, owner: owner.email, user: user.email, store: store.name });

  await mongoose.disconnect();
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });

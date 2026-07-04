import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}

export default async function connectDB() {
  try {
    const conn = await mongoose.connect(MONGODB_URI);

    console.log("✅ MongoDB Connected");

    return conn;
  } catch (error) {
    console.error("❌ MongoDB Connection Error");
    console.error(error);
    throw error;
  }
}
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import dns from "dns";

// Bypass local Windows DNS resolving issues for MongoDB Atlas SRV records
dns.setServers(["8.8.8.8", "8.8.4.4"]);

let mongoServer;

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017/mens-fashion";
  
  try {
    // Attempt to connect to the configured URI with a 2-second timeout
    console.log(`Attempting to connect to MongoDB at ${uri}...`);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.log("Could not connect to external/local MongoDB service. Starting in-memory database fallback...");
    try {
      // Create MongoMemoryServer instance
      mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      console.log(`Starting virtual in-memory MongoDB at ${mongoUri}`);
      
      await mongoose.connect(mongoUri);
      console.log("MongoDB In-Memory Connected successfully!");
    } catch (innerError) {
      console.error(`Fatal Database Error: ${innerError.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;

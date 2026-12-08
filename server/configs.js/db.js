import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database connected successfully");
    });

    const mongodbURI = process.env.MONGODB_URI;
    const projectName = "Resume-builder";

    if (!mongodbURI) {
      throw new Error("MONGODB_URI environment variable is not set");
    }

    await mongoose.connect(mongodbURI, {
      dbName: projectName,
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
  }
};

export default connectDB;
import mongoose from "mongoose";
import colors from "colors";

const connectDB = async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 sec timeout to avoid hangs
    });
    console.log(
      `✅ Connected to MongoDB: ${conn.connection.host}`.bgMagenta.white
    );
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`.bgRed.white);
    process.exit(1); // Stop app if DB fails to connect
  }
};

export default connectDB;

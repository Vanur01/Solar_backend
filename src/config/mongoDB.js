import { connect } from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();



const connectDB = async () => {
  try {
    const conn = await connect(process.env.MONGO_URL);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`🚀 MongoDB is running...`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;

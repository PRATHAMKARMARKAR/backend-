import dotenv from "dotenv";
import connectDB from "./db/index.js";
dotenv.config(
    {
        path: ".env"
    }
);
// console.log('🚀 MONGO_URI:', process.env.MONGO_URI);
connectDB();
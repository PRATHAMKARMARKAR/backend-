import mongoose from "mongoose";
import { DB_NAME } from "../costraints.js";


const connectDB = async() => {
    try {
        const connectionInstances = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log("MONGODB CONNECTED",connectionInstances.connection.host);
    } catch (error) {
        console.log("MONGODB CONECTION FAILED",error);
        process.exit(1);
    }
}

export default connectDB;
//config/db.js
// STEP 2
import mongoose from "mongoose";

export const connectDB = async ()=>{
    try{
        const uri = process.env.MONGO_URL;
        if(!uri) throw new Error ('MONGO_URL not set in .env');
        await mongoose.connect(uri, {
            // If you don’t use await, the next line (console.log('✅ MongoDB Connected'))
            // will run immediately, before the database connection
            //  is actually ready.
        })
        console.log('MongoDB connected')
    }catch(err){
        console.error('MongoDB connection error:' , err.message);
        process.exit(1);
    }
}
export default connectDB;
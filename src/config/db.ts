import { promises } from "dns";
import mongoose from "mongoose";
import"dotenv/config"

const connectDB = async ():Promise<void> =>{
    const MONGODB_URL = process.env.MONGODB_URL

    if(!MONGODB_URL){
        console.log("missing URL")
        throw new Error("missing URL");
    }
    try{
        await mongoose.connect(MONGODB_URL)
        console.log("connected")
    }catch(err: any){
        console.log("error connecting")
    }
}

export default connectDB 


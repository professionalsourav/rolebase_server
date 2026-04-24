import mongoose from "mongoose";
import colors from "colors";
export const connectDB = async () =>{

    try {
        
        const conn = await mongoose.connect(process.env.MONGO);
        console.log(`connected to mongodb database ${conn.connection.host}`.bgMagenta.white)
    } catch (error) {
        console.log(`error in mongodb ${error}`.bgRed.white)
    }
}
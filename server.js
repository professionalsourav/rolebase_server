import express from "express";
import colors from "colors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import morgan from "morgan";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import authRouter from "./routes/auth.js";
import Admin from "./routes/admin.js";
import { verifyUser } from "./middleware/verifyUser.js";
//configue env
dotenv.config();

//connect database 
connectDB();

const app = express();


//middleware
app.use(express.json())
app.use(morgan("dev"));
app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
    credentials: true
}))
app.use(cookieParser());

app.get("/", (req,res) =>{
res.send("<h1>welcome to auth server</h1>")
})

//routes
app.use("/api/auth", authRouter )
app.use("/api", Admin  )

//port 
const PORT = process.env.PORT;

//run listen

app.listen(PORT, () =>{
    console.log(`server running on ${PORT}`.bgCyan.white);
})
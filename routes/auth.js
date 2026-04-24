import  express  from "express";
import { signin, signup } from "../controller/user.js";


const authRouter = express.Router();

authRouter.post("/signup",signup)
authRouter.post("/login", signin)

export default authRouter;
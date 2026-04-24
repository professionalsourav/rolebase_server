import  express  from "express";
import { admin, udash } from "../controller/admin.js";
import { verifyUser } from "../middleware/verifyUser.js";
import { verifyUdashboard } from "../middleware/userMiddleware.js";

const Admin = express.Router();

Admin.get("/admin",verifyUser, admin);
Admin.get("/user",verifyUdashboard, udash  );

export default Admin;
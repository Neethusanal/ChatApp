import { Router } from "express";
import { userLogin } from "./userController.js";

const UserRouter = Router();

UserRouter.post("/login", userLogin);

export default UserRouter;
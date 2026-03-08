import { Router } from "express";
import UserRouter from "./User/userRoutes.js";

const router = Router();

router.use("/users", UserRouter);

export default router;
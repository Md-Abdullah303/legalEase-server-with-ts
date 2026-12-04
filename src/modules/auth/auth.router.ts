import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.get("/signup", authController.register);

export const authRouter = router;

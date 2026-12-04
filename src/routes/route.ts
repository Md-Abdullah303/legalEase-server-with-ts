import { Router } from "express";
import { authRouter } from "../modules/auth/auth.router";

const router = Router();

// Auth
router.use("/api/v1/auth", authRouter);

export const routerHandler = router;

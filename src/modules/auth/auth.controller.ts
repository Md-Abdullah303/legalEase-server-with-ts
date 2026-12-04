import type { Request, Response, NextFunction } from "express";
import { authService } from "./auth.service";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.registerIntoDB();

    console.log(result);

    res.status(200).json({
      success: true,
      message: "Register success fully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error?.message,
      data: error,
    });
  }
};

export const authController = {
  register,
};

import type { Request, Response, NextFunction } from "express";
import { authService } from "./auth.service";
import { AppError } from "../../middleware/errorHandler";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.registerIntoDB();

    console.log(result);

    // res.status(200).json({
    //   success: true,
    //   message: "Register success fully",
    //   data: result,
    // });
    throw new AppError(400, "validation faliaure");
  } catch (error: any) {
    next(error);
  }
};

export const authController = {
  register,
};

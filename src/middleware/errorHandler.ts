import type { Request, Response, NextFunction } from "express";

interface errorFiled {
  field: string;
  message: string;
}

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public errors?: errorFiled[],
  ) {
    super(message);
  }
}

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const errorStatusCode = err?.statusCode || 500;
  const errorMessage = err?.message ? err.message : "Internal Server Error!";

  res.status(errorStatusCode).json({
    success: false,
    message: errorMessage,
    ...(err?.errors && { error: err.errors }),
  });
};

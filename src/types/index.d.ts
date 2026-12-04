export {};
import express from "express";
import type { JwtPayload } from "jsonwebtoken";

declare global {
  interface Error {
    statusCode: number;
  }

  namespace express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

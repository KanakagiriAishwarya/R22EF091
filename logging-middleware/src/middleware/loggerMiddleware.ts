// middleware/loggerMiddleware.ts
import { Request, Response, NextFunction } from "express";
import { Log } from "../logger";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  Log("backend", "info", "middleware", `Incoming ${req.method} ${req.url}`);
  next();
}
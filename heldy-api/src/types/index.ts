import type { Request } from "express";

export interface ApiErrorBody {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ApiErrorBody | null;
  meta?: { total: number; page: number; limit: number } | null;
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}
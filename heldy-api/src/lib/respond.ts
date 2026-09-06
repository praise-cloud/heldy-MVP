import type { Response } from "express";
import type { ApiResponse } from "../types";

/** Uniform response envelope. `meta` is included only for paginated listings. */
export function ok<T>(res: Response, data: T, meta?: ApiResponse<T>["meta"], status = 200): void {
  res.status(status).json({
    success: true,
    data,
    error: null,
    meta: meta ?? null,
  } satisfies ApiResponse<T>);
}
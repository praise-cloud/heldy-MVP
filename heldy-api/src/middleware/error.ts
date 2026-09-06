import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
  }
}

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    error: { code: "NOT_FOUND", message: `Route ${req.method} ${req.originalUrl} not found`, details: null },
  });
};

function zodDetails(err: ZodError): Record<string, string[]> {
  const details: Record<string, string[]> = {};
  for (const issue of err.issues) {
    const key = issue.path.map(String).join(".") || "root";
    (details[key] ??= []).push(issue.message);
  }
  return details;
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(422).json({
      success: false,
      data: null,
      error: { code: "VALIDATION_ERROR", message: "Validation failed", details: zodDetails(err) },
    });
    return;
  }
  if (err instanceof ApiError) {
    res.status(err.status).json({
      success: false,
      data: null,
      error: { code: err.code, message: err.message, details: err.details ?? null },
    });
    return;
  }
  if (err && typeof err === "object" && "name" in err && err.name === "MulterError") {
    const message = err.code === "LIMIT_FILE_SIZE" ? "File too large (max 10MB)" : "Upload failed";
    res.status(422).json({
      success: false,
      data: null,
      error: { code: "VALIDATION_ERROR", message, details: null },
    });
    return;
  }
  // Last-resort server-side log; never leaks internals to the client.
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    data: null,
    error: { code: "INTERNAL_ERROR", message: "Internal server error", details: null },
  });
};
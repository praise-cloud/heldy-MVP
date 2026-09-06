import rateLimit, { ipKeyGenerator, type Options } from "express-rate-limit";
import type { Request, Response } from "express";

// ponytail: in-memory store (default) is fine for a single instance MVP. Swap `store`
// for rate-limit-redis when running multiple instances.

function make(opts: Partial<Options> & { windowMs: number; limit: number }): ReturnType<typeof rateLimit> {
  return rateLimit({
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req: Request, res: Response) => {
      res.status(429).json({
        success: false,
        data: null,
        error: { code: "RATE_LIMITED", message: "Too many requests, please try again later", details: null },
      });
    },
    ...opts,
  });
}

export const loginLimiter = make({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  keyGenerator: (req) => String(req.body?.email ?? ipKeyGenerator(req.ip ?? "")),
});

export const forgotPasswordLimiter = make({
  windowMs: 60 * 60 * 1000,
  limit: 3,
  keyGenerator: (req) => String(req.body?.email ?? ipKeyGenerator(req.ip ?? "")),
});

export const signupLimiter = make({ windowMs: 60 * 60 * 1000, limit: 10 });

export const sharedLimiter = make({ windowMs: 60 * 1000, limit: 30 });

export const apiLimiter = make({ windowMs: 60 * 1000, limit: 100 });
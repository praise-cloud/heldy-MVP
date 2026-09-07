import type { RequestHandler } from "express";
import { verifyToken } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { ApiError } from "./error";

export const requireAuth: RequestHandler = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
    const userId = token ? verifyToken(token, "access") : null;
    if (!userId) throw new ApiError(401, "UNAUTHORIZED", "Missing or invalid access token");

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, accountStatus: true, deletedAt: true },
    });
    if (!user || user.accountStatus === "DELETED" || user.deletedAt) {
      throw new ApiError(401, "UNAUTHORIZED", "Account not found or deactivated");
    }
    req.userId = user.id;
    next();
  } catch (err) {
    next(err);
  }
};
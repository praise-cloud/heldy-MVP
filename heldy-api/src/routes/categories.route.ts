import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { pid } from "../lib/query";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const createSchema = z.object({
  category_name: z.string().trim().min(1, "category_name is required").max(100),
});

const idParam = z.object({ id: z.string().uuid("Invalid category id") });

function toDto(cat: { id: string; categoryName: string; isCustom: boolean; _count?: { documents: number } }) {
  return {
    id: cat.id,
    category_name: cat.categoryName,
    is_custom: cat.isCustom,
    document_count: cat._count?.documents ?? 0,
  };
}

router.get("/", async (req, res, next) => {
  try {
    const categories = await prisma.documentCategory.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "asc" },
      include: { _count: { select: { documents: { where: { isDeleted: false } } } } },
    });
    ok(res, categories.map(toDto));
  } catch (err) {
    next(err);
  }
});

router.post("/", validate({ body: createSchema }), async (req, res, next) => {
  try {
    const { category_name } = req.body;
    const existing = await prisma.documentCategory.findFirst({ where: { userId: req.userId, categoryName: category_name } });
    if (existing) throw new ApiError(409, "CONFLICT", "Category already exists");

    const cat = await prisma.documentCategory.create({
      data: { userId: req.userId!, categoryName: category_name, isCustom: true },
      include: { _count: { select: { documents: { where: { isDeleted: false } } } } },
    });
    ok(res, toDto(cat), undefined, 201);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", validate({ params: idParam, body: createSchema }), async (req, res, next) => {
  try {
    const cat = await prisma.documentCategory.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!cat) throw new ApiError(404, "NOT_FOUND", "Category not found");
    const existing = await prisma.documentCategory.findFirst({
      where: { userId: req.userId, categoryName: req.body.category_name, id: { not: cat.id } },
    });
    if (existing) throw new ApiError(409, "CONFLICT", "Category already exists");

    const updated = await prisma.documentCategory.update({
      where: { id: cat.id },
      data: { categoryName: req.body.category_name },
      include: { _count: { select: { documents: { where: { isDeleted: false } } } } },
    });
    ok(res, toDto(updated));
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", validate({ params: idParam }), async (req, res, next) => {
  try {
    const cat = await prisma.documentCategory.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!cat) throw new ApiError(404, "NOT_FOUND", "Category not found");
    // documents.categoryId is ON DELETE SET NULL → they become uncategorized automatically.
    await prisma.documentCategory.delete({ where: { id: cat.id } });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

export default router;
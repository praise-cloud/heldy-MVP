import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { qnum, pid } from "../lib/query";
import { ALLOWED_MIME_TYPES, buildStoragePath, getFileUrl, putFile, readFile } from "../lib/storage";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(new ApiError(422, "VALIDATION_ERROR", `Unsupported file type: ${file.mimetype}`));
      return;
    }
    cb(null, true);
  },
});

const idParam = z.object({ id: z.string().uuid("Invalid document id") });

const metadataSchema = z.object({
  file_name: z.string().trim().min(1).max(255).optional(),
  category_id: z.string().uuid().optional().nullable(),
  provider_id: z.string().uuid().optional().nullable(),
  document_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "document_date must be YYYY-MM-DD").optional().nullable(),
  notes: z.string().max(5000).optional().nullable(),
});

const uploadFieldsSchema = z.object({
  title: z.string().trim().min(1, "title is required").max(255),
  categoryId: z.string().uuid().optional().nullable(),
  providerId: z.string().uuid().optional().nullable(),
  documentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable(),
  notes: z.string().max(5000).optional().nullable(),
});

const SORT_COLUMNS: Record<string, string> = {
  upload_date: "createdAt",
  document_date: "documentDate",
  file_name: "fileName",
};

function toBool(v: unknown): boolean {
  return !!v;
}

async function getOwnedDocument(userId: string, id: string) {
  const doc = await prisma.document.findFirst({
    where: { id, userId, isDeleted: false },
    include: { category: { select: { id: true, categoryName: true } }, provider: { select: { id: true, providerName: true } } },
  });
  if (!doc) throw new ApiError(404, "NOT_FOUND", "Document not found");
  return doc;
}

async function toDocumentDto(doc: Awaited<ReturnType<typeof getOwnedDocument>>) {
  return {
    id: doc.id,
    file_name: doc.fileName,
    file_size: doc.fileSize,
    file_type: doc.fileType,
    file_url: await getFileUrl(doc.filePath),
    category: doc.category ? { id: doc.category.id, category_name: doc.category.categoryName } : null,
    provider: doc.provider ? { id: doc.provider.id, provider_name: doc.provider.providerName } : null,
    document_date: doc.documentDate?.toISOString().slice(0, 10) ?? null,
    notes: doc.notes,
    upload_date: doc.createdAt,
    is_deleted: doc.isDeleted,
  };
}

router.get("/", async (req, res, next) => {
  try {
    const limit = qnum(req.query.limit, 20, 100);
    const page = qnum(req.query.page, 1, 100000);
    const { categoryId, providerId, q, sortBy, order } = req.query;

    const sortKey = typeof sortBy === "string" && SORT_COLUMNS[sortBy] ? SORT_COLUMNS[sortBy] : "createdAt";
    const orderDir = order === "asc" ? "asc" : "desc";

    const where = {
      userId: req.userId!,
      isDeleted: false,
      categoryId: typeof categoryId === "string" ? categoryId : undefined,
      providerId: typeof providerId === "string" ? providerId : undefined,
      fileName: typeof q === "string" && q.trim() ? { contains: q.trim(), mode: "insensitive" as const } : undefined,
    };

    const [total, docs] = await prisma.$transaction([
      prisma.document.count({ where }),
      prisma.document.findMany({
        where,
        orderBy: { [sortKey]: orderDir },
        skip: (page - 1) * limit,
        take: limit,
        include: { category: { select: { id: true, categoryName: true } }, provider: { select: { id: true, providerName: true } } },
      }),
    ]);

    ok(
      res,
      await Promise.all(docs.map((d) => toDocumentDto(d))),
      { total, page, limit }
    );
  } catch (err) {
    next(err);
  }
});

router.post("/", upload.single("file"), validate({ body: uploadFieldsSchema }), async (req, res, next) => {
  try {
    if (!req.file) throw new ApiError(422, "VALIDATION_ERROR", "file is required");

    const { title, categoryId, providerId, documentDate, notes } = req.body;
    if (toBool(categoryId) && !(await prisma.documentCategory.findFirst({ where: { id: categoryId, userId: req.userId } }))) {
      throw new ApiError(400, "INVALID_REFERENCE", "categoryId does not belong to you");
    }
    if (toBool(providerId) && !(await prisma.healthcareProvider.findUnique({ where: { id: providerId } }))) {
      throw new ApiError(400, "INVALID_REFERENCE", "providerId does not exist");
    }

    const storagePath = buildStoragePath(req.userId!, req.file.mimetype);
    await putFile(storagePath, req.file);

    const doc = await prisma.document.create({
      data: {
        userId: req.userId!,
        fileName: title,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
        filePath: storagePath,
        categoryId: categoryId ?? null,
        providerId: providerId ?? null,
        documentDate: documentDate ? new Date(documentDate) : new Date(),
        notes: notes ?? null,
      },
      include: { category: { select: { id: true, categoryName: true } }, provider: { select: { id: true, providerName: true } } },
    });
    ok(res, await toDocumentDto(doc), undefined, 201);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", validate({ params: idParam }), async (req, res, next) => {
  try {
    ok(res, await toDocumentDto(await getOwnedDocument(req.userId!, pid(req.params.id))));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", validate({ params: idParam, body: metadataSchema }), async (req, res, next) => {
  try {
    await getOwnedDocument(req.userId!, pid(req.params.id));
    const { file_name, category_id, provider_id, document_date, notes } = req.body;

    if (toBool(category_id) && !(await prisma.documentCategory.findFirst({ where: { id: category_id, userId: req.userId } }))) {
      throw new ApiError(400, "INVALID_REFERENCE", "category_id does not belong to you");
    }

    const doc = await prisma.document.update({
      where: { id: pid(req.params.id) },
      data: {
        fileName: file_name,
        categoryId: category_id,
        providerId: provider_id,
        documentDate: document_date ? new Date(document_date) : undefined,
        notes,
      },
      include: { category: { select: { id: true, categoryName: true } }, provider: { select: { id: true, providerName: true } } },
    });
    ok(res, await toDocumentDto(doc));
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", validate({ params: idParam }), async (req, res, next) => {
  try {
    const doc = await prisma.document.findFirst({ where: { id: pid(req.params.id), userId: req.userId, isDeleted: false } });
    if (!doc) throw new ApiError(404, "NOT_FOUND", "Document not found");
    await prisma.$transaction([
      prisma.document.update({ where: { id: doc.id }, data: { isDeleted: true, deletedAt: new Date() } }),
      prisma.documentShare.updateMany({ where: { documentId: doc.id, isActive: true }, data: { isActive: false } }),
    ]);
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/download", validate({ params: idParam }), async (req, res, next) => {
  try {
    const doc = await getOwnedDocument(req.userId!, pid(req.params.id));
    const buffer = await readFile(doc.filePath);
    res.setHeader("Content-Type", doc.fileType);
    res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(doc.fileName)}`);
    res.send(buffer);
  } catch (err) {
    next(err);
  }
});

export default router;
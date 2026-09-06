import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Express } from "express";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { ApiError } from "../middleware/error";

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET ?? "documents";
const UPLOAD_DIR = path.resolve(process.cwd(), "uploads");

export const supabase: SupabaseClient | null =
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
    : null;

const EXT_BY_MIME: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "text/plain": "txt",
};

export const ALLOWED_MIME_TYPES = Object.keys(EXT_BY_MIME);

export function extensionForMime(mime: string): string | null {
  return EXT_BY_MIME[mime] ?? null;
}

export function buildStoragePath(userId: string, mime: string): string {
  const ext = extensionForMime(mime) ?? "bin";
  return `${userId}/${randomUUID()}.${ext}`;
}

// ponytail: local FS fallback so dev/tests run without Supabase; Supabase Storage is the prod backend.
export async function putFile(storagePath: string, file: Express.Multer.File): Promise<void> {
  if (supabase) {
    const { error } = await supabase.storage.from(BUCKET).upload(storagePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });
    if (error) throw new ApiError(502, "STORAGE_ERROR", `Upload to storage failed: ${error.message}`);
    return;
  }
  const abs = path.join(UPLOAD_DIR, storagePath);
  await fs.mkdir(path.dirname(abs), { recursive: true });
  await fs.writeFile(abs, file.buffer);
}

export async function readFile(storagePath: string): Promise<Buffer> {
  if (supabase) {
    const { data, error } = await supabase.storage.from(BUCKET).download(storagePath);
    if (error) throw new ApiError(404, "NOT_FOUND", "File not found in storage");
    return Buffer.from(await data.arrayBuffer());
  }
  try {
    return await fs.readFile(path.join(UPLOAD_DIR, storagePath));
  } catch {
    throw new ApiError(404, "NOT_FOUND", "File not found in storage");
  }
}

export async function getFileUrl(storagePath: string): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(storagePath, 3600);
  return data?.signedUrl ?? null;
}
// Typed API client for the Heldy backend (heldy/api-contract.md).
// Base URL: same-origin /api (rewritten in next.config.ts) or NEXT_PUBLIC_API_URL.

import { useAuthStore } from "@/store/auth";
import type {
  AuthResponse,
  Category,
  DocumentItem,
  DocumentListParams,
  DocumentSortBy,
  SortOrder,
  UploadDocumentInput,
  UserProfile,
} from "@/lib/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export class ApiRequestError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = "ApiRequestError";
    this.code = code;
    this.status = status;
  }
}

interface Envelope<T> {
  success: boolean;
  data: T | null;
  meta?: { total: number; page: number; limit: number };
}

async function request<T>(
  path: string,
  init: RequestInit & { auth?: boolean } = {},
): Promise<{ data: T; meta?: Envelope<T>["meta"] }> {
  const { auth = true, headers, ...rest } = init;
  const merged = new Headers(headers);

  if (!(rest.body instanceof FormData) && rest.body !== undefined) {
    merged.set("Content-Type", "application/json");
  }

  if (auth) {
    const token = useAuthStore.getState().token;
    if (token) merged.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${BASE_URL}${path}`, { ...rest, headers: merged });

  if (res.status === 204) return { data: null as T };

  const body = (await res.json().catch(() => null)) as Envelope<T> | null;

  if (!res.ok || !body?.success) {
    const err = (body?.data as { error?: { code?: string; message?: string } })
      ?.error;
    const code = err?.code ?? "INTERNAL_ERROR";
    const message = err?.message ?? `Request failed (${res.status})`;

    if (res.status === 401) {
      useAuthStore.getState().clear();
      if (
        typeof window !== "undefined" &&
        !window.location.pathname.startsWith("/login")
      ) {
        window.location.replace(`${window.location.origin}/login`);
      }
    }

    throw new ApiRequestError(message, code, res.status);
  }

  return { data: body.data as T, meta: body.meta };
}

function buildQuery(params: Record<string, string | number | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

/* ---------- Auth ---------- */

export function login(email: string, password: string) {
  return request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    auth: false,
  });
}

export function signup(input: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}) {
  return request<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(input),
    auth: false,
  });
}

export function logout() {
  return request<null>("/auth/logout", { method: "POST" });
}

export function forgotPassword(email: string) {
  return request<null>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
    auth: false,
  });
}

/* ---------- Users ---------- */

export function getMe() {
  return request<UserProfile>("/users/me");
}

export function updateMe(input: Partial<UserProfile>) {
  return request<UserProfile>("/users/me", {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

/* ---------- Documents ---------- */

export async function listDocuments(
  params: DocumentListParams = {},
): Promise<{ items: DocumentItem[]; total: number; page: number }> {
  const { data, meta } = await request<DocumentItem[]>(
    `/documents${buildQuery({
      page: params.page,
      limit: params.limit,
      categoryId: params.categoryId,
      providerId: params.providerId,
      q: params.q,
      sortBy: params.sortBy,
      order: params.order,
    })}`,
  );
  return {
    items: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
  };
}

export function getDocument(id: string) {
  return request<DocumentItem>(`/documents/${id}`);
}

export function uploadDocument(input: UploadDocumentInput) {
  const form = new FormData();
  form.append("file", input.file);
  form.append("title", input.title);
  if (input.categoryId) form.append("categoryId", input.categoryId);
  if (input.providerId) form.append("providerId", input.providerId);
  if (input.documentDate) form.append("documentDate", input.documentDate);
  if (input.notes) form.append("notes", input.notes);
  return request<DocumentItem>("/documents", { method: "POST", body: form });
}

export function updateDocument(
  id: string,
  input: {
    file_name?: string;
    category_id?: string;
    provider_id?: string;
    document_date?: string | null;
    notes?: string | null;
  },
) {
  return request<DocumentItem>(`/documents/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteDocument(id: string) {
  return request<null>(`/documents/${id}`, { method: "DELETE" });
}

/** Returns the download URL (requires Authorization header). */
export function documentDownloadUrl(id: string) {
  return `${BASE_URL}/documents/${id}/download`;
}

/** Downloads via fetch + blob so the Bearer token is attached. */
export async function downloadDocument(id: string, fileName: string) {
  const token = useAuthStore.getState().token;
  const res = await fetch(`${BASE_URL}/documents/${id}/download`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- Categories ---------- */

export function listCategories() {
  return request<Category[]>("/categories");
}

export function createCategory(category_name: string) {
  return request<Category>("/categories", {
    method: "POST",
    body: JSON.stringify({ category_name }),
  });
}

export function deleteCategory(id: string) {
  return request<null>(`/categories/${id}`, { method: "DELETE" });
}

/* ---------- Helpers ---------- */

export function sortByLabel(value: DocumentSortBy): string {
  switch (value) {
    case "document_date":
      return "Document date";
    case "file_name":
      return "File name";
    default:
      return "Upload date";
  }
}

export function sortOrderLabel(value: SortOrder): string {
  return value === "asc" ? "Ascending" : "Newest first";
}
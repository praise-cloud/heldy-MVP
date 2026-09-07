// Shared API types matching heldy/api-contract.md

export interface ApiError {
  code:
    | "UNAUTHORIZED"
    | "FORBIDDEN"
    | "NOT_FOUND"
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "INTERNAL_ERROR"
    | "CONFLICT";
  message: string;
  details?: Record<string, unknown>;
}

export interface ApiMeta {
  total: number;
  page: number;
  limit: number;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
  meta?: ApiMeta;
}

export interface AuthUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string | null;
  subscription_tier: "free" | "pro" | "family";
  email_verified: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface UserProfile extends AuthUser {
  age?: number | null;
  gender?: string | null;
  blood_type?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  profile_picture_url?: string | null;
  created_at: string;
}

export interface Category {
  id: string;
  category_name: string;
  is_custom: boolean;
  document_count: number;
}

export interface DocumentItem {
  id: string;
  file_name: string;
  file_size: number;
  file_type: string;
  file_url: string;
  category: { id: string; category_name: string } | null;
  provider: { id: string; provider_name: string } | null;
  document_date: string | null;
  notes: string | null;
  upload_date: string;
  is_deleted: boolean;
}

export interface UploadDocumentInput {
  file: File;
  title: string;
  categoryId?: string;
  providerId?: string;
  documentDate?: string;
  notes?: string;
}

export type DocumentSortBy = "upload_date" | "document_date" | "file_name";
export type SortOrder = "asc" | "desc";

export interface DocumentListParams {
  categoryId?: string;
  providerId?: string;
  q?: string;
  sortBy?: DocumentSortBy;
  order?: SortOrder;
  page?: number;
  limit?: number;
}
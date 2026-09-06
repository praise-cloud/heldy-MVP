"use client";

import { useDeferredValue, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { UploadCloud, Search, LayoutGrid, List, FolderOpen, AlertTriangle } from "lucide-react";

import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState } from "@/components/empty-state";
import { DocumentCard, DocumentCardCompact } from "@/components/document-card";
import { UploadDocumentDialog } from "@/components/document-upload-dialog";
import { DocumentCardSkeleton, DocumentRowSkeleton } from "@/components/loading";
import { listCategories, listDocuments } from "@/lib/api";
import type { DocumentSortBy, SortOrder } from "@/lib/types";

const PAGE_SIZE = 12;

export default function DocumentsPage() {
  const [uploadOpen, setUploadOpen] = useState(false);

  // Client-only filters (server can't read Zustand; see implementation-summary)
  const [q, setQ] = useState("");
  const deferredQ = useDeferredValue(q);
  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [sortBy, setSortBy] = useState<DocumentSortBy>("upload_date");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");

  // Reset page when filters change — adjusted during render (react-hooks/set-state-in-effect)
  const filterKey = `${deferredQ}|${categoryId}|${sortBy}|${order}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setPage(1);
  }

  const docs = useQuery({
    queryKey: ["documents", deferredQ, categoryId, sortBy, order, page],
    queryFn: () =>
      listDocuments({
        q: deferredQ || undefined,
        categoryId,
        sortBy,
        order,
        page,
        limit: PAGE_SIZE,
      }),
    placeholderData: (prev) => prev,
  });

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await listCategories()).data ?? [],
    staleTime: 60_000,
  });

  const list = docs.data?.items ?? [];
  const total = docs.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function selectCategory(id: string | undefined) {
    setCategoryId(id);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Documents</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {total} record{total === 1 ? "" : "s"}
          </p>
        </div>
        <Button variant="cta" onClick={() => setUploadOpen(true)}>
          <UploadCloud className="mr-2" aria-hidden />
          Upload
        </Button>
      </div>

      {/* Search + filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-tertiary"
            aria-hidden
          />
          <Input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name…"
            aria-label="Search documents"
            className="h-11 rounded-xl pl-10"
          />
        </div>

        {/* Sort */}
        <Select
          value={`${sortBy}:${order}`}
          onValueChange={(v) => {
            if (!v) return;
            const [sb, o] = v.split(":") as [DocumentSortBy, SortOrder];
            setSortBy(sb);
            setOrder(o);
          }}
        >
          <SelectTrigger className="h-11 rounded-xl" aria-label="Sort documents">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="upload_date:desc">Newest first</SelectItem>
            <SelectItem value="upload_date:asc">Oldest first</SelectItem>
            <SelectItem value="document_date:desc">Document date (newest)</SelectItem>
            <SelectItem value="file_name:asc">File name A–Z</SelectItem>
          </SelectContent>
        </Select>

        {/* View toggle */}
        <div
          className="flex items-center rounded-xl border border-border bg-bg-card p-1"
          role="group"
          aria-label="View"
        >
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg transition-colors",
              view === "grid" ? "bg-brand-teal/15 text-brand-teal" : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            <LayoutGrid className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg transition-colors",
              view === "list" ? "bg-brand-teal/15 text-brand-teal" : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            <List className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* Category chips */}
      {categories.data && categories.data.length > 0 && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => selectCategory(undefined)}
            aria-pressed={!categoryId}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              !categoryId
                ? "bg-brand-teal text-[#0A0A0A]"
                : "bg-bg-card text-text-secondary hover:bg-white/5",
            )}
          >
            All
          </button>
          {categories.data.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(categoryId === cat.id ? undefined : cat.id)}
              aria-pressed={categoryId === cat.id}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                categoryId === cat.id
                  ? "bg-brand-teal/10 text-brand-teal"
                  : "bg-bg-card text-text-secondary hover:bg-white/5",
              )}
            >
              {cat.category_name}
              <span className="ml-1.5 text-xs opacity-70">{cat.document_count}</span>
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {docs.isPending && page === 1 ? (
        <div
          className={cn(
            "grid gap-4",
            view === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1",
          )}
        >
          {Array.from({ length: 8 }).map((_, i) =>
            view === "grid" ? <DocumentCardSkeleton key={i} /> : <DocumentRowSkeleton key={i} />,
          )}
        </div>
      ) : docs.isError ? (
        <EmptyState
          icon={AlertTriangle}
          title="Couldn’t load documents"
          description={
            docs.error instanceof Error ? docs.error.message : "Please try again."
          }
          action={
            <Button variant="outline" onClick={() => void docs.refetch()}>
              Retry
            </Button>
          }
        />
      ) : list.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title={q || categoryId ? "No matching documents" : "No documents yet"}
          description={
            q || categoryId
              ? "Try a different search term or clear the category filter."
              : "Upload your first medical record to get started."
          }
          action={
            q || categoryId ? (
              <Button variant="outline" onClick={() => { setQ(""); setCategoryId(undefined); }}>
                Clear filters
              </Button>
            ) : (
              <Button variant="cta" onClick={() => setUploadOpen(true)}>
                <UploadCloud className="mr-2" aria-hidden />
                Upload a document
              </Button>
            )
          }
        />
      ) : (
        <div
          className={cn(
            "grid gap-4",
            view === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1",
          )}
        >
          {list.map((doc) =>
            view === "grid" ? (
              <DocumentCard key={doc.id} document={doc} />
            ) : (
              <DocumentCardCompact key={doc.id} document={doc} />
            ),
          )}
        </div>
      )}

      {/* Pagination */}
      {total > PAGE_SIZE && (
        <nav
          className="flex items-center justify-center gap-4 pt-4"
          aria-label="Pagination"
        >
          <Button
            variant="outline"
            disabled={page <= 1 || docs.isFetching}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="text-sm text-text-secondary">
            Page {docs.data?.page ?? page} of {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= totalPages || docs.isFetching}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </nav>
      )}

      <UploadDocumentDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
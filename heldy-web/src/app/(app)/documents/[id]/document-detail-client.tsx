"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, FileText, Image as ImageIcon, FileType2, Download, Trash2, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CategoryBadge } from "@/components/category-badge";
import { EmptyState } from "@/components/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { deleteDocument, downloadDocument, getDocument } from "@/lib/api";
import { formatDate, formatDateTime, formatFileSize } from "@/lib/format";

function FileIcon({ fileType, className }: { fileType: string; className?: string }) {
  if (fileType.startsWith("image/")) return <ImageIcon className={className} aria-hidden />;
  if (fileType === "text/plain") return <FileType2 className={className} aria-hidden />;
  return <FileText className={className} aria-hidden />;
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="text-sm text-text-tertiary">{label}</dt>
      <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

export function DocumentDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const doc = useQuery({
    queryKey: ["document", id],
    queryFn: async () => (await getDocument(id)).data,
    retry: 1,
  });

  const remove = useMutation({
    mutationFn: () => deleteDocument(id),
    onSuccess: () => {
      toast.success("Document deleted");
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
      router.push("/documents");
    },
    onError: (err) =>
      toast.error(err instanceof Error ? err.message : "Delete failed"),
  });

  if (doc.isPending) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Skeleton className="h-80 rounded-2xl" />
          <div className="space-y-3">
            <Skeleton className="h-40 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (doc.isError || !doc.data) {
    return (
      <EmptyState
        icon={AlertTriangle}
        title="Document not found"
        description={
          doc.error instanceof Error
            ? doc.error.message
            : "This document may have been deleted."
        }
        action={
          <Button variant="outline" onClick={() => router.push("/documents")}>
            Back to documents
          </Button>
        }
      />
    );
  }

  const d = doc.data;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/documents"
          className="flex w-fit items-center gap-1 text-sm text-text-secondary transition-colors hover:text-brand-teal"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to documents
        </Link>
        <h1 className="mt-3 text-2xl font-semibold text-foreground break-words">
          {d.file_name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <CategoryBadge category={d.category} />
          <p className="text-xs text-text-tertiary">
            Uploaded {formatDateTime(d.upload_date)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Preview panel */}
        <section
          className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-raised p-8"
          aria-label="Document preview"
        >
          <span className="flex size-20 items-center justify-center rounded-2xl bg-brand-blue/10">
            <FileIcon fileType={d.file_type} className="size-10 text-brand-blue" />
          </span>
          <p className="text-center text-sm text-text-secondary">
            Preview requires the Heldy viewer (coming in Phase 2). The file is
            stored securely and can be downloaded.
          </p>
          <Button
            variant="cta"
            onClick={() =>
              void downloadDocument(d.id, d.file_name).catch((err) =>
                toast.error(err instanceof Error ? err.message : "Download failed"),
              )
            }
          >
            <Download className="mr-2" aria-hidden />
            Download file
          </Button>
        </section>

        {/* Details */}
        <div className="space-y-6">
          <section
            className="rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card p-6 shadow-card"
            aria-label="Document details"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text-tertiary">
              Details
            </h2>
            <dl className="mt-2 divide-y divide-[rgba(34,34,34,0.5)]">
              <DetailRow label="Type" value={d.file_type || "—"} />
              <DetailRow label="Size" value={formatFileSize(d.file_size)} />
              <DetailRow
                label="Document date"
                value={d.document_date ? formatDate(d.document_date) : "—"}
              />
              <DetailRow
                label="Provider"
                value={d.provider?.provider_name ?? "—"}
              />
            </dl>
          </section>

          {d.notes && (
            <section
              className="rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card p-6 shadow-card"
              aria-label="Notes"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-text-tertiary">
                Notes
              </h2>
              <p className="mt-3 text-sm whitespace-pre-wrap text-text-secondary">
                {d.notes}
              </p>
            </section>
          )}

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() =>
                void downloadDocument(d.id, d.file_name).catch((err) =>
                  toast.error(err instanceof Error ? err.message : "Download failed"),
                )
              }
            >
              <Download className="mr-2" aria-hidden />
              Download
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 className="mr-2" aria-hidden />
              Delete
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete document?</DialogTitle>
            <DialogDescription>
              “{d.file_name}” will be permanently deleted. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={remove.isPending}
              onClick={() => {
                setConfirmOpen(false);
                remove.mutate();
              }}
            >
              {remove.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
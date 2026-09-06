"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Image as ImageIcon, FileType2, MoreVertical, Download, Trash2, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cn } from "cn";
import { CategoryBadge } from "@/components/category-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteDocument, downloadDocument } from "@/lib/api";
import { formatDate, formatFileSize } from "@/lib/format";
import type { DocumentItem } from "@/lib/types";

function FileIcon({ fileType, className }: { fileType: string; className?: string }) {
  if (fileType.startsWith("image/")) return <ImageIcon className={className} aria-hidden />;
  if (fileType === "text/plain") return <FileType2 className={className} aria-hidden />;
  return <FileText className={className} aria-hidden />;
}

export function DocumentCard({ document }: { document: DocumentItem }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const remove = useMutation({
    mutationFn: () => deleteDocument(document.id),
    onSuccess: () => {
      toast.success("Document deleted");
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
    onError: (err) =>
      toast.error(err instanceof Error ? err.message : "Delete failed"),
  });

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-lg border border-[rgba(34,34,34,0.5)] bg-bg-card shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#333333] hover:shadow-card-hover"
      aria-label={`Document: ${document.file_name}`}
    >
      <Link
        href={`/documents/${document.id}`}
        className="flex h-[120px] items-center justify-center bg-bg-raised"
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/10">
          <FileIcon fileType={document.file_type} className="size-6 text-brand-blue" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/documents/${document.id}`} className="block">
          <h3 className="line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-brand-teal">
            {document.file_name}
          </h3>
        </Link>
        <CategoryBadge category={document.category} />
        <p className="text-xs text-text-tertiary">
          {formatDate(document.document_date ?? document.upload_date)} ·{" "}
          {formatFileSize(document.file_size)}
        </p>

        <div className="mt-auto flex items-center justify-end gap-1 pt-1">
          <DropdownMenu>
            <DropdownMenuTrigger
              className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-white/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:outline-none"
              aria-label={`Actions for ${document.file_name}`}
            >
              <MoreVertical className="size-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={4} className="w-44">
              <DropdownMenuItem
                onClick={() => router.push(`/documents/${document.id}`)}
              >
                <FileText className="mr-2" aria-hidden /> Open
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  void downloadDocument(document.id, document.file_name).catch((err) =>
                    toast.error(err instanceof Error ? err.message : "Download failed"),
                  )
                }
              >
                <Download className="mr-2" aria-hidden /> Download
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => remove.mutate()}
              >
                <Trash2 className="mr-2" aria-hidden /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </article>
  );
}

/** Compact card used for recent documents on the dashboard. */
export function DocumentCardCompact({ document }: { document: DocumentItem }) {
  return (
    <Link
      href={`/documents/${document.id}`}
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border bg-bg-card px-4 py-3 shadow-card",
        "transition-colors hover:border-[#333333] hover:bg-bg-elevated",
      )}
      aria-label={`Document: ${document.file_name}`}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10">
        <FileIcon fileType={document.file_type} className="size-5 text-brand-blue" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {document.file_name}
        </p>
        <p className="truncate text-xs text-text-tertiary">
          {formatDate(document.document_date ?? document.upload_date)} ·{" "}
          {formatFileSize(document.file_size)}
        </p>
      </div>
      <CategoryBadge category={document.category} className="hidden sm:inline-flex" />
      <ChevronRight className="size-4 shrink-0 text-[#333333]" aria-hidden />
    </Link>
  );
}
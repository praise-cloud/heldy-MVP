"use client";

import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UploadCloud, FileText, LoaderCircle, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { listCategories, uploadDocument } from "@/lib/api";
import { formatFileSize } from "@/lib/format";

const MAX_SIZE = 10 * 1024 * 1024; // 10MB per api-contract
const ACCEPTED = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/msword",
  "text/plain",
];

const schema = z.object({
  title: z.string().min(1, "Enter a title").max(200, "Title is too long"),
  categoryId: z.string().optional(),
  documentDate: z.string().optional(),
  notes: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof schema>;

export function UploadDocumentDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await listCategories()).data ?? [],
    staleTime: 60_000,
  });

  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const upload = useMutation({
    mutationFn: ({ file, values }: { file: File; values: FormValues }) =>
      uploadDocument({
        file,
        title: values.title,
        categoryId: values.categoryId || undefined,
        documentDate: values.documentDate || undefined,
        notes: values.notes || undefined,
      }),
    onSuccess: () => {
      toast.success("Document uploaded");
      setFile(null);
      setCategoryId(undefined);
      reset();
      onOpenChange(false);
      void queryClient.invalidateQueries({ queryKey: ["documents"] });
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (err) =>
      toast.error(err instanceof Error ? err.message : "Upload failed"),
  });

  function pickFile(next: File | null) {
    if (!next) return;
    if (next.size > MAX_SIZE) {
      toast.error("File is larger than 10MB");
      return;
    }
    if (!ACCEPTED.includes(next.type)) {
      toast.error("Only PDF, JPG, PNG, DOCX, and TXT files are allowed");
      return;
    }
    setFile(next);
    setValue("title", next.name.replace(/\.[^.]+$/, ""), { shouldValidate: true });
  }

  function onSubmit(values: FormValues) {
    if (!file) {
      toast.error("Choose a file to upload");
      return;
    }
    upload.mutate({ file, values });
  }

  function resetDialog() {
    setFile(null);
    setCategoryId(undefined);
    setDragOver(false);
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : resetDialog())}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload document</DialogTitle>
          <DialogDescription>
            Store a medical record — PDF, image, DOCX, or text up to 10MB.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* File dropzone */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED.join(",")}
              className="sr-only"
              onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
              id="doc-file-input"
            />
            {file ? (
              <div className="flex items-center gap-3 rounded-xl border border-brand-teal/40 bg-brand-teal/5 p-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10">
                  <FileText className="size-5 text-brand-blue" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                  <p className="text-xs text-text-tertiary">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Remove file"
                  onClick={() => {
                    setFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                >
                  <X className="size-4" aria-hidden />
                </Button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  pickFile(e.dataTransfer.files?.[0] ?? null);
                }}
                className={`flex w-full flex-col items-center gap-2 rounded-xl border border-dashed p-6 text-center transition-colors ${dragOver ? "border-brand-teal bg-brand-teal/5" : "border-[#333333] hover:border-brand-teal/60"}`}
                aria-label="Choose or drop a file to upload"
              >
                <UploadCloud className="size-8 text-text-tertiary" aria-hidden />
                <span className="text-sm font-medium text-foreground">
                  Drop files here or <span className="text-brand-teal">browse</span>
                </span>
                <span className="text-xs text-text-tertiary">
                  PDF, JPG, PNG, DOCX or TXT · max 10MB
                </span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="doc-title">Title</Label>
            <Input
              id="doc-title"
              className="h-11 rounded-xl"
              placeholder="Blood Test Feb 2026"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
              {...register("title")}
            />
            {errors.title && (
              <p id="title-error" className="text-xs text-status-error">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doc-category">Category</Label>
              <Select
                value={categoryId}
                onValueChange={(v) => {
                  setCategoryId(v ?? undefined);
                  setValue("categoryId", v ?? undefined);
                }}
              >
                <SelectTrigger id="doc-category" className="h-11 w-full rounded-xl">
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {categories.data?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="doc-date">Document date</Label>
              <Input
                id="doc-date"
                type="date"
                className="h-11 rounded-xl"
                {...register("documentDate")}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="doc-notes">Notes</Label>
            <Textarea
              id="doc-notes"
              className="min-h-20 rounded-xl"
              placeholder="Optional notes (e.g. cholesterol slightly elevated)"
              {...register("notes")}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={resetDialog}>
              Cancel
            </Button>
            <Button type="submit" variant="cta" disabled={upload.isPending}>
              {upload.isPending ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Uploading…
                </>
              ) : (
                "Upload"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
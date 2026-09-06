"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, FolderOpen, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/empty-state";
import { CategoryBadge, categoryTone } from "@/components/category-badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createCategory, deleteCategory, listCategories } from "@/lib/api";

export default function CategoriesPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await listCategories()).data ?? [],
    staleTime: 30_000,
  });

  const create = useMutation({
    mutationFn: () => createCategory(name.trim()),
    onSuccess: () => {
      toast.success("Category created");
      setName("");
      setError(null);
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (err) =>
      setError(err instanceof Error ? err.message : "Couldn’t create category"),
  });

  const remove = useMutation({
    mutationFn: () => {
      if (!deleteTarget) throw new Error("No category selected");
      return deleteCategory(deleteTarget);
    },
    onSuccess: () => {
      toast.success("Category deleted");
      setDeleteTarget(null);
      void queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (err) =>
      toast.error(err instanceof Error ? err.message : "Delete failed"),
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter a category name");
      return;
    }
    setError(null);
    create.mutate();
  }

  const deleteTargetCat = categories.data?.find((c) => c.id === deleteTarget);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Categories</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Organize your records. {categories.data?.length ?? 0} categories in use.
        </p>
      </div>

      {/* Create form */}
      <form
        onSubmit={onSubmit}
        className="flex flex-wrap items-end gap-3 rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card p-6 shadow-card"
        noValidate
      >
        <div className="min-w-[220px] flex-1 space-y-2">
          <Label htmlFor="category-name">New category</Label>
          <Input
            id="category-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="e.g. Cardiology"
            className="h-11 rounded-xl"
            aria-invalid={!!error}
            aria-describedby={error ? "category-error" : undefined}
          />
          {error && (
            <p id="category-error" className="text-xs text-status-error">
              {error}
            </p>
          )}
        </div>
        <Button
          type="submit"
          variant="cta"
          className="h-11"
          disabled={create.isPending || !name.trim()}
        >
          {create.isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
          ) : (
            <Plus className="mr-1 size-4" aria-hidden />
          )}
          Add category
        </Button>
      </form>

      {/* List */}
      {categories.isPending ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-2xl" />
          ))}
        </div>
      ) : categories.data && categories.data.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.data.map((cat) => (
            <li
              key={cat.id}
              className="flex items-center gap-3 rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card p-4 shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${categoryTone(cat.category_name)}`}
              >
                <FolderOpen className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <CategoryBadge category={cat} />
                <p className="mt-1 text-xs text-text-tertiary">
                  {cat.document_count} document{cat.document_count === 1 ? "" : "s"}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${cat.category_name}`}
                onClick={() => setDeleteTarget(cat.id)}
                className="text-text-tertiary hover:text-status-error"
              >
                <Trash2 className="size-4" aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={FolderOpen}
          title="No categories yet"
          description="Create your first category above to start organizing records. Default categories are added by Heldy."
        />
      )}

      {/* Delete confirm */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete category?</DialogTitle>
            <DialogDescription>
              “{deleteTargetCat?.category_name}” will be removed. Its documents
              keep their files but lose this grouping.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={remove.isPending}
              onClick={() => remove.mutate()}
            >
              {remove.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
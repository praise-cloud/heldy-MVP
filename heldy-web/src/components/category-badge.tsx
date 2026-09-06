import { cn } from "cn";
import type { Category } from "@/lib/types";

/** Color-mapped badge per card.md category palette. */
const categoryStyles: Record<string, string> = {
  "Lab Results": "bg-[rgba(74,144,226,0.15)] text-brand-blue",
  Prescription: "bg-[rgba(0,212,170,0.15)] text-brand-teal",
  Imaging: "bg-[rgba(139,92,246,0.15)] text-brand-purple",
  Insurance: "bg-[rgba(241,196,15,0.15)] text-brand-gold",
  Other: "bg-[rgba(160,160,160,0.15)] text-text-secondary",
};

export function categoryTone(name: string) {
  return categoryStyles[name] ?? categoryStyles["Other"];
}

export function CategoryBadge({
  category,
  className,
}: {
  category: Pick<Category, "category_name"> | null;
  className?: string;
}) {
  if (!category) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        categoryTone(category.category_name),
        className,
      )}
      aria-label={`Category: ${category.category_name}`}
    >
      {category.category_name}
    </span>
  );
}
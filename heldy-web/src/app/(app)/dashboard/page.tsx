"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  UploadCloud,
  FileText,
  Users,
  Siren,
  ChevronRight,
  FolderOpen,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { StatCard } from "@/components/stat-card";
import { StatCardSkeleton, DocumentRowSkeleton } from "@/components/loading";
import { DocumentCardCompact } from "@/components/document-card";
import { UploadDocumentDialog } from "@/components/document-upload-dialog";
import { listCategories, listDocuments } from "@/lib/api";
import { useAuthStore } from "@/store/auth";
import { formatFileSize } from "@/lib/format";

const quickActions = [
  { label: "Upload document", icon: UploadCloud, key: "upload" },
  { label: "View documents", icon: FileText, href: "/documents" },
  { label: "Find providers", icon: Users, href: "/providers", soon: true },
  { label: "Emergency SOS", icon: Siren, href: "/emergency", soon: true, danger: true },
];

export default function DashboardPage() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const firstName = user?.first_name ?? "there";

  const docs = useQuery({
    queryKey: ["documents", "recent"],
    queryFn: async () =>
      (await listDocuments({ limit: 5, sortBy: "upload_date", order: "desc" }))
        .items,
  });

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await listCategories()).data ?? [],
    staleTime: 60_000,
  });

  const totalDocs = docs.data?.length ?? 0;
  const totalBytes = docs.data?.reduce((sum, d) => sum + d.file_size, 0) ?? 0;

  const isLoading = docs.isLoading || docs.isFetching;

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section aria-labelledby="dashboard-title">
        <p className="text-sm text-[#666666]">Welcome back</p>
        <h1
          id="dashboard-title"
          className="mt-1 text-2xl font-semibold text-foreground sm:text-3xl"
        >
          Hi, {firstName} 👋
        </h1>
        <p className="mt-2 max-w-xl text-sm text-text-secondary">
          Your health records, all in one place. Upload a new document or pick up
          where you left off.
        </p>
      </section>

      {/* Quick actions */}
      <section aria-label="Quick actions">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {quickActions.map((action) => {
            if (action.key === "upload") {
              return (
                <Button
                  key={action.key}
                  variant="cta"
                  className="h-auto min-h-[96px] flex-col gap-2 rounded-2xl text-base"
                  onClick={() => setUploadOpen(true)}
                >
                  <action.icon className="size-6" aria-hidden />
                  {action.label}
                </Button>
              );
            }
            return action.soon ? (
              <button
                key={action.key}
                type="button"
                aria-disabled="true"
                title="Coming soon"
                className="flex h-auto min-h-[96px] flex-col items-center justify-center gap-2 rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card text-sm font-medium text-text-tertiary shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <action.icon className="size-6 text-text-tertiary" aria-hidden />
                {action.label}
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px]">
                  Soon
                </span>
              </button>
            ) : (
              <Link
                key={action.key}
                href={action.href ?? "#"}
                className="flex h-auto min-h-[96px] flex-col items-center justify-center gap-2 rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card text-sm font-medium text-foreground shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <action.icon className="size-6 text-brand-teal" aria-hidden />
                {action.label}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <section aria-label="Your records at a glance" className="mt-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {isLoading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard label="Total Documents" value={totalDocs} />
              <StatCard label="Categories" value={categories.data?.length ?? 0} />
              <StatCard label="Storage Used" value={formatFileSize(totalBytes)} hint="recent 5" />
              <StatCard
                label="Providers"
                value={0}
                hint="coming soon"
              />
            </>
          )}
        </div>
      </section>

      {/* Recent documents */}
      <section aria-labelledby="recent-title" className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="recent-title" className="text-lg font-semibold text-foreground">
            Recent documents
          </h2>
          <Link
            href="/documents"
            className="flex items-center gap-1 text-sm font-medium text-brand-teal hover:underline"
          >
            View all <ChevronRight className="size-4" aria-hidden />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            <DocumentRowSkeleton />
            <DocumentRowSkeleton />
            <DocumentRowSkeleton />
          </div>
        ) : docs.data && docs.data.length > 0 ? (
          <div className="space-y-3">
            {docs.data.map((doc) => (
              <DocumentCardCompact key={doc.id} document={doc} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FolderOpen}
            title="No documents yet"
            description="Upload your first medical record to see it here."
            action={
              <Button variant="cta" onClick={() => setUploadOpen(true)}>
                <UploadCloud className="mr-2" aria-hidden />
                Upload a document
              </Button>
            }
          />
        )}
      </section>

      <UploadDocumentDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
import { DocumentDetailClient } from "./document-detail-client";

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // Next 16: params is a Promise — must await
  return <DocumentDetailClient id={id} />;
}
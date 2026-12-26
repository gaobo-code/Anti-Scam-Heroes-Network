import { notFound } from "next/navigation";
import PageErrorPreview from "./page-error-preview";

export default function PageErrorPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <PageErrorPreview />;
}

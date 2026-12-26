"use client";

import ErrorPage from "../../error";

export default function PageErrorPreview() {
  return <ErrorPage retry={() => window.location.reload()} />;
}

import { useEffect } from "react";
import { site } from "../data/site";

// Sets the document <title> per page for better SEO & sharing.
export default function usePageMeta(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} · ${site.name}`
      : `${site.name} — ${site.title}`;
  }, [pageTitle]);
}

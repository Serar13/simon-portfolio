import { useEffect } from "react";
import { site } from "../data/site";

// Sets the document <title> per page for better SEO & sharing.
// Brand first (SIMON.), the person behind it right after.
export default function usePageMeta(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} · SIMON.`
      : `SIMON. — ${site.name}, ${site.title}`;
  }, [pageTitle]);
}

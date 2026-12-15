"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.gtag) {
        const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
        window.gtag("config", "G-9R25BZ3DC4", {
          page_path: url,
          send_page_view: true
        });
      }

      // Track server-side real user visitor with current page path
      const pagePath = pathname || "/";
      fetch(`/api/track_visitor.php?page=${encodeURIComponent(pagePath)}`).catch(() => {});
    }
  }, [pathname, searchParams]);

  return null;
}

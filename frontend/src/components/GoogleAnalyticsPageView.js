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

      // Track server-side visitor
      fetch("/api/track_visitor.php").catch(() => {});
    }
  }, [pathname, searchParams]);

  return null;
}

"use client";

import { useRef, useState, useEffect } from "react";

/**
 * LazySection — renders children only when scrolled near the viewport.
 * Uses IntersectionObserver with a generous rootMargin so content
 * loads just before the user reaches it (no visible delay).
 *
 * Props:
 *  - children: React node(s) to lazy-render
 *  - rootMargin: observer margin (default "400px" — starts rendering 400px before visible)
 *  - minHeight: placeholder height before content loads (default "200px")
 *  - className: optional wrapper class
 *  - id: optional section id
 */
export default function LazySection({
  children,
  rootMargin = "400px",
  minHeight = "200px",
  className = "",
  id = "",
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If IntersectionObserver is not supported, render immediately
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Once visible, never un-render
        }
      },
      {
        rootMargin: `${rootMargin} 0px ${rootMargin} 0px`,
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      id={id || undefined}
      className={className || undefined}
      style={!isVisible ? { minHeight } : undefined}
    >
      {isVisible ? children : null}
    </div>
  );
}

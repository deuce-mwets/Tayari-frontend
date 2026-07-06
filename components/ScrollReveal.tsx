"use client";

import { useEffect } from "react";

/**
 * Mounts an IntersectionObserver that adds the `.in` class to any
 * `.reveal` element as it scrolls into view. Drop this once near the
 * top of the page — it observes the whole document, no props needed.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in");
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}

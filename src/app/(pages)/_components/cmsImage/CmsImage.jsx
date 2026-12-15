"use client";

import { useState } from "react";

export const IMAGE_PLACEHOLDER = "/image-placeholder.svg";

// Drop-in replacement for <img> for any image that can come from the CMS.
// - Lazy-loads by default (pass loading="eager" for above-the-fold images),
//   so images further down the page only download when scrolled near.
// - Falls back to a neutral placeholder when the image is missing or fails
//   to load (e.g. the CMS's Cloudinary account is unavailable), instead of
//   showing the browser's broken-image icon. Only the image is replaced:
//   the surrounding CMS content (names, titles, text) still renders.
export default function CmsImage({ src, alt = "", loading = "lazy", ...props }) {
  // Remembers which URL failed, so a new src automatically gets a fresh try.
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;

  // The image can fail before React hydrates, in which case onError never
  // fires: a finished load with no pixels means it failed.
  const checkAlreadyFailed = (img) => {
    if (img && !failed && img.complete && img.naturalWidth === 0) {
      setFailedSrc(src);
    }
  };

  return (
    <img
      ref={checkAlreadyFailed}
      src={failed ? IMAGE_PLACEHOLDER : src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}

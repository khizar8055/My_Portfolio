"use client";

import { useCallback, useEffect, useState } from "react";

type QRLightboxGalleryProps = {
  adminFiles: string[];
  mobileFiles: string[];
};

export default function QRLightboxGallery({ adminFiles, mobileFiles }: QRLightboxGalleryProps) {
  const [activeTab, setActiveTab] = useState<"admin" | "mobile">("admin");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentFiles = activeTab === "admin" ? adminFiles : mobileFiles;
  const folderPath = activeTab === "admin" ? "QR/Admin_images" : "QR/mobile_images";

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % currentFiles.length : 0));
  }, [lightboxIndex, currentFiles.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + currentFiles.length) % currentFiles.length : 0));
  }, [lightboxIndex, currentFiles.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  return (
    <>
      {/* Tab switcher */}
      <div className="mb-5 flex gap-2">
        <button
          type="button"
          onClick={() => { setActiveTab("admin"); setLightboxIndex(null); }}
          className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
            activeTab === "admin"
              ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
              : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
          }`}
        >
          Admin Panel ({adminFiles.length})
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab("mobile"); setLightboxIndex(null); }}
          className={`rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-all duration-300 ${
            activeTab === "mobile"
              ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
              : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
          }`}
        >
          Mobile App ({mobileFiles.length})
        </button>
      </div>

      {/* Grid */}
      {currentFiles.length === 0 ? (
        <p className="rounded-xl border border-indigo-200/20 bg-black/20 p-4 text-sm text-indigo-50/70">
          No images found in this folder yet.
        </p>
      ) : (
        <div className={`grid gap-4 ${activeTab === "mobile" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
          {currentFiles.map((fileName, index) => (
            <figure
              key={fileName}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-indigo-300/25 bg-black/25 transition-all duration-300 hover:border-indigo-300/50 hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)]"
              onClick={() => setLightboxIndex(index)}
            >
              <img
                src={`/${folderPath}/${encodeURIComponent(fileName)}`}
                alt={`${activeTab === "admin" ? "Admin" : "Mobile"} screen ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute bottom-2 left-2 right-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-[10px] text-indigo-200/80 truncate">{fileName}</p>
              </div>
            </figure>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && currentFiles[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            type="button"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            onClick={closeLightbox}
            aria-label="Close"
          >
            ✕
          </button>

          {/* Navigation */}
          <button
            type="button"
            className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous"
          >
            ←
          </button>

          <button
            type="button"
            className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next"
          >
            →
          </button>

          {/* Image */}
          <img
            src={`/${folderPath}/${encodeURIComponent(currentFiles[lightboxIndex])}`}
            alt={`${activeTab === "admin" ? "Admin" : "Mobile"} screen ${lightboxIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1 text-xs text-white/80">
            {lightboxIndex + 1} / {currentFiles.length}
          </div>
        </div>
      )}
    </>
  );
}

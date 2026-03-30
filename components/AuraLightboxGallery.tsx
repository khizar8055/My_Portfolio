"use client";

import { useEffect, useMemo, useState } from "react";

type AuraLightboxGalleryProps = {
  files: string[];
  projectFolder: string;
  title?: string;
  subtitle?: string;
};

function toProjectImagePath(projectFolder: string, imageName: string): string {
  return `/${encodeURIComponent(projectFolder)}/${encodeURIComponent(imageName)}`;
}

export default function AuraLightboxGallery({
  files,
  projectFolder,
  title = "Aura Health Screens",
  subtitle = "Production-style healthcare workflows from assets/AuraHealth",
}: AuraLightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const hasImages = files.length > 0;
  const activeSrc = useMemo(() => {
    if (activeIndex === null || !files[activeIndex]) {
      return null;
    }
    return toProjectImagePath(projectFolder, files[activeIndex]);
  }, [activeIndex, files, projectFolder]);

  const goPrev = () => {
    if (!hasImages) {
      return;
    }
    setActiveIndex((prev) => {
      if (prev === null) {
        return 0;
      }
      return (prev - 1 + files.length) % files.length;
    });
  };

  const goNext = () => {
    if (!hasImages) {
      return;
    }
    setActiveIndex((prev) => {
      if (prev === null) {
        return 0;
      }
      return (prev + 1) % files.length;
    });
  };

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, goNext, goPrev]);

  return (
    <section className="aura-panel space-y-4 rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-xl font-black tracking-tight text-[#e9fff9]">{title}</h3>
          <p className="mt-1 text-sm text-[#d4f7ee]/80">{subtitle}</p>
        </div>
        <div className="rounded-full border border-emerald-200/30 bg-emerald-100/5 px-3 py-1 text-xs font-semibold text-emerald-100/85">
          {files.length} Screens
        </div>
      </div>

      {!hasImages ? (
        <p className="rounded-xl border border-emerald-200/20 bg-black/20 p-4 text-sm text-emerald-50/75">
          No images found in AuraHealth folder yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {files.map((fileName, index) => (
            <button
              type="button"
              key={fileName}
              className="aura-3d-card group relative overflow-hidden rounded-2xl border border-emerald-200/25 bg-black/25 text-left"
              style={{ animationDelay: `${index * 35}ms` }}
              onClick={() => setActiveIndex(index)}
              aria-label={`Open screenshot ${index + 1} in fullscreen`}
            >
              <img
                src={toProjectImagePath(projectFolder, fileName)}
                alt={`Aura Health screen ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-emerald-200/35 bg-[#071a16]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-100/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Open Fullscreen
              </div>
            </button>
          ))}
        </div>
      )}

      {activeIndex !== null && activeSrc ? (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Aura Health image lightbox"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="aura-lightbox-shell relative w-full max-w-6xl rounded-2xl border border-emerald-200/25 bg-[#041310]/95 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.65)] md:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-emerald-100/95">Aura Health Gallery</p>
                <p className="mt-1 text-xs text-emerald-100/65">
                  {activeIndex + 1} / {files.length}
                </p>
              </div>
              <button
                type="button"
                className="rounded-lg border border-emerald-200/30 bg-emerald-100/5 px-3 py-1.5 text-xs font-semibold text-emerald-100/90 transition-colors hover:bg-emerald-100/10"
                onClick={() => setActiveIndex(null)}
              >
                Close (Esc)
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-emerald-300/25 bg-black/40">
              <img
                src={activeSrc}
                alt={`Aura Health screenshot ${activeIndex + 1}`}
                className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-emerald-200/30 bg-[#08201a]/85 px-3 py-2 text-xs font-bold text-emerald-50/95 transition-colors hover:bg-[#0b2e25]"
                aria-label="Previous image"
              >
                ←
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-emerald-200/30 bg-[#08201a]/85 px-3 py-2 text-xs font-bold text-emerald-50/95 transition-colors hover:bg-[#0b2e25]"
                aria-label="Next image"
              >
                →
              </button>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {files.map((fileName, index) => (
                <button
                  type="button"
                  key={`thumb-${fileName}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-14 w-20 flex-none overflow-hidden rounded-lg border transition-all ${
                    index === activeIndex
                      ? "border-emerald-200/85 ring-2 ring-emerald-300/40"
                      : "border-emerald-300/20 opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View screenshot ${index + 1}`}
                >
                  <img
                    src={toProjectImagePath(projectFolder, fileName)}
                    alt={`Aura Health thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

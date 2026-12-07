import { useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function ScreenshotLightbox({
  gallery,
  onClose,
  onChangeIndex,
}) {
  const isOpen = Boolean(gallery);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onChangeIndex(
          (gallery.index - 1 + gallery.screens.length) % gallery.screens.length
        );
      } else if (e.key === "ArrowRight") {
        onChangeIndex((gallery.index + 1) % gallery.screens.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, gallery, onClose, onChangeIndex]);

  if (!gallery) return null;

  const { title, screens, index } = gallery;
  const currentSrc = screens[index];

  const goPrev = () =>
    onChangeIndex((index - 1 + screens.length) % screens.length);
  const goNext = () => onChangeIndex((index + 1) % screens.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-100 truncate">
              {title}
            </h3>
            <p className="font-mono text-xs text-zinc-400">
              Screen {index + 1} of {screens.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-700 transition shrink-0"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="relative mt-4 flex items-center justify-center bg-zinc-900/50 rounded-xl border border-zinc-800/70 p-3 sm:p-6 min-h-[320px] sm:min-h-[460px]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="absolute left-2 sm:left-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-700/80 bg-zinc-950/85 text-zinc-200 hover:text-white hover:border-zinc-500 transition shadow-lg"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={currentSrc}
            alt={`${title} screen ${index + 1}`}
            className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl border border-zinc-800 shadow-xl"
          />

          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="absolute right-2 sm:right-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-700/80 bg-zinc-950/85 text-zinc-200 hover:text-white hover:border-zinc-500 transition shadow-lg"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

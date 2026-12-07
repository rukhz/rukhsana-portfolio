import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub } from "react-icons/fa";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsDown,
  FiMaximize2,
} from "react-icons/fi";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";
import ScreenshotLightbox from "./ScreenshotLightbox";

gsap.registerPlugin(ScrollTrigger);

const MODE_CONFIG = {
  desktop: {
    perspective: 1400,
    minScale: 0.76,
    peakScale: 1.0,
    depthDrop: 210,
    peakZ: 0,
    maxRotateY: 16,
  },
  tablet: {
    perspective: 1800,
    minScale: 0.84,
    peakScale: 1.0,
    depthDrop: 115,
    peakZ: 0,
    maxRotateY: 10,
  },
};

function getGalleryMode() {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "mobile";
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "mobile";
  }
  if (window.matchMedia("(min-width: 1024px)").matches) {
    return "desktop";
  }
  if (window.matchMedia("(min-width: 768px)").matches) {
    return "tablet";
  }
  return "mobile";
}

function formatCounter(current, total) {
  return `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function ProjectShowcase3D({ project, index, galleryMode, onOpenLightbox }) {
  const pinSectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const surfaceRefs = useRef([]);
  const sheenRefs = useRef([]);
  const progressFillRef = useRef(null);
  const counterRef = useRef(null);

  const scrollTriggerRef = useRef(null);
  const metricsRef = useRef({
    stageWidth: 0,
    maxScroll: 0,
    cardCenters: [],
    activeIndex: 0,
    lastNotifiedIndex: 0,
  });

  const isPinnedMode = galleryMode === "desktop" || galleryMode === "tablet";
  const modeConfig = MODE_CONFIG[galleryMode] || null;

  const resetInlineStyles = useCallback(() => {
    if (trackRef.current) {
      trackRef.current.style.paddingLeft = "";
      trackRef.current.style.paddingRight = "";
      trackRef.current.style.transform = "";
    }
    cardRefs.current.forEach((card) => {
      if (!card) return;
      card.style.transform = "";
      card.style.opacity = "";
      card.style.zIndex = "";
    });
    surfaceRefs.current.forEach((surface) => {
      if (!surface) return;
      delete surface.dataset.hovered;
      delete surface.dataset.baseBorder;
      delete surface.dataset.baseShadow;
      surface.style.transform = "";
      surface.style.transition = "";
      surface.style.boxShadow = "";
      surface.style.borderColor = "";
    });
    sheenRefs.current.forEach((sheen) => {
      if (!sheen) return;
      sheen.style.opacity = "0";
    });
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleX(0.03)";
    }
    if (counterRef.current) {
      counterRef.current.textContent = formatCounter(1, project.screens.length);
    }
  }, [project.screens.length]);

  useEffect(() => {
    const pinEl = pinSectionRef.current;
    const stageEl = stageRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !stageEl || !trackEl || !modeConfig) {
      resetInlineStyles();
      return;
    }

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length === 0) return;

      const measure = () => {
        const stageWidth = stageEl.clientWidth;
        const firstW = cards[0]?.offsetWidth || 220;
        const lastW = cards[cards.length - 1]?.offsetWidth || 220;

        const padLeft = Math.max(24, (stageWidth - firstW) / 2);
        const padRight = Math.max(24, (stageWidth - lastW) / 2);

        trackEl.style.paddingLeft = `${padLeft}px`;
        trackEl.style.paddingRight = `${padRight}px`;

        const maxScroll = Math.max(0, trackEl.scrollWidth - stageWidth);
        const cardCenters = cards.map(
          (card) => card.offsetLeft + card.offsetWidth / 2
        );

        metricsRef.current = {
          ...metricsRef.current,
          stageWidth,
          maxScroll,
          cardCenters,
        };
      };

      const applyCardTransforms = (currentX, progress = 0) => {
        const { stageWidth, cardCenters } = metricsRef.current;
        if (!stageWidth || cardCenters.length === 0) return;

        const halfStage = stageWidth / 2;
        const spread = Math.max(260, stageWidth * 0.42);
        let closestIdx = 0;
        let closestDist = Infinity;

        for (let i = 0; i < cards.length; i += 1) {
          const card = cards[i];
          const centerX = cardCenters[i] + currentX;
          const dist = centerX - halfStage;
          const norm = Math.max(-1.6, Math.min(1.6, dist / spread));
          const abs = Math.abs(norm);

          if (abs < closestDist) {
            closestDist = abs;
            closestIdx = i;
          }

          // Smooth center-weighted bell curve (1 at center, 0 at edges)
          const bell = Math.pow(
            Math.max(0, 1 - Math.min(1, abs / 1.15)),
            1.35
          );

          const scale =
            modeConfig.minScale +
            (modeConfig.peakScale - modeConfig.minScale) * bell;
          const z =
            -modeConfig.depthDrop +
            (modeConfig.peakZ + modeConfig.depthDrop) * bell;
          const rotateY =
            -Math.sign(norm) * Math.min(1, abs) * modeConfig.maxRotateY;

          // Entering from right remains clear; exiting left fades smoothly
          const opacity =
            norm >= 0
              ? Math.max(0.42, 1 - Math.max(0, abs - 0.55) * 0.45)
              : Math.max(0.14, 1 - Math.min(0.86, abs * 0.62));

          card.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px) scale(${scale.toFixed(4)}) rotateY(${rotateY.toFixed(2)}deg)`;
          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(Math.round(50 - abs * 25));

          const surface = surfaceRefs.current[i];
          if (surface) {
            const borderAlpha = (0.08 + bell * 0.22).toFixed(2);
            const shadowAlpha = (0.45 + bell * 0.45).toFixed(2);
            const baseBorder = `rgba(255, 255, 255, ${borderAlpha})`;
            const baseShadow = `0 ${Math.round(14 + bell * 22)}px ${Math.round(28 + bell * 44)}px -14px rgba(0, 0, 0, ${shadowAlpha}), 0 8px 20px -10px rgba(0, 0, 0, 0.7)`;
            surface.dataset.baseBorder = baseBorder;
            surface.dataset.baseShadow = baseShadow;

            if (!surface.dataset.hovered) {
              surface.style.borderColor = baseBorder;
              surface.style.boxShadow = baseShadow;
            }
          }
        }

        metricsRef.current.activeIndex = closestIdx;

        if (
          closestDist < 0.28 &&
          metricsRef.current.lastNotifiedIndex !== closestIdx
        ) {
          metricsRef.current.lastNotifiedIndex = closestIdx;
          window.dispatchEvent(
            new CustomEvent("portfolio:screenshot-center", {
              detail: { projectId: project.id, screenIndex: closestIdx },
            })
          );
        }

        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${Math.max(0.03, progress)})`;
        }
        if (counterRef.current) {
          counterRef.current.textContent = formatCounter(
            closestIdx + 1,
            cards.length
          );
        }
      };

      measure();
      applyCardTransforms(0, 0);

      const tween = gsap.to(trackEl, {
        x: () => -metricsRef.current.maxScroll,
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          anticipatePin: 1,
          scrub: 0.75,
          start: "top top",
          end: () => `+=${Math.max(360, metricsRef.current.maxScroll)}`,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            gsap.set(trackEl, { x: 0 });
            measure();
          },
          onRefresh: (self) => {
            const currentX = Number(gsap.getProperty(trackEl, "x")) || 0;
            applyCardTransforms(currentX, self.progress);
          },
          onUpdate: (self) => {
            const currentX = Number(gsap.getProperty(trackEl, "x")) || 0;
            applyCardTransforms(currentX, self.progress);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger;

      // Refresh ScrollTrigger once screenshots decode natural widths
      const imgs = Array.from(trackEl.querySelectorAll("img"));
      const handleImgLoad = () => {
        ScrollTrigger.refresh();
      };
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", handleImgLoad, { once: true });
        }
      });

      return () => {
        imgs.forEach((img) => {
          img.removeEventListener("load", handleImgLoad);
        });
        scrollTriggerRef.current = null;
      };
    }, pinEl);

    return () => {
      ctx.revert();
      resetInlineStyles();
    };
  }, [modeConfig, project.id, project.screens.length, resetInlineStyles]);

  const handleStep = (direction) => {
    const st = scrollTriggerRef.current;
    const { stageWidth, maxScroll, cardCenters, activeIndex } =
      metricsRef.current;

    if (isPinnedMode && st && maxScroll > 0 && cardCenters.length > 0) {
      const targetIndex = Math.max(
        0,
        Math.min(cardCenters.length - 1, activeIndex + direction)
      );
      const rawTargetX = -(cardCenters[targetIndex] - stageWidth / 2);
      const clampedX = Math.max(-maxScroll, Math.min(0, rawTargetX));
      const targetProgress = Math.abs(clampedX) / maxScroll;
      const targetScrollY = st.start + (st.end - st.start) * targetProgress;

      window.scrollTo({
        top: targetScrollY,
        behavior: "smooth",
      });
      return;
    }

    if (stageRef.current) {
      stageRef.current.scrollBy({
        left: direction * 260,
        behavior: "smooth",
      });
    }
  };

  const applyHover3D = (screenIdx, clientX, clientY, isEntering) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(hover: none)").matches)
    ) {
      return;
    }

    const card = cardRefs.current[screenIdx];
    const surface = surfaceRefs.current[screenIdx];
    const sheen = sheenRefs.current[screenIdx];
    if (!card || !surface) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
    const py = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
    const rotateY = px * 11;
    const rotateX = -py * 8;

    surface.dataset.hovered = "true";
    surface.style.transition = isEntering
      ? "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease, border-color 260ms ease"
      : "transform 90ms ease-out, box-shadow 220ms ease, border-color 220ms ease";
    surface.style.transform = `translate3d(0, -10px, 24px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    surface.style.borderColor = "rgba(255, 255, 255, 0.38)";
    surface.style.boxShadow =
      "0 40px 85px -16px rgba(0, 0, 0, 0.96), 0 18px 36px -10px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.25)";

    if (sheen) {
      const gx = ((px + 0.5) * 100).toFixed(1);
      const gy = ((py + 0.5) * 100).toFixed(1);
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.16), transparent 62%)`;
    }
  };

  const resetHover3D = (screenIdx) => {
    const surface = surfaceRefs.current[screenIdx];
    const sheen = sheenRefs.current[screenIdx];
    if (surface) {
      delete surface.dataset.hovered;
      surface.style.transition =
        "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 340ms ease, border-color 340ms ease";
      surface.style.transform =
        "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
      surface.style.borderColor = surface.dataset.baseBorder || "";
      surface.style.boxShadow = surface.dataset.baseShadow || "";
    }
    if (sheen) {
      sheen.style.opacity = "0";
    }
  };

  return (
    <div
      ref={pinSectionRef}
      className={`relative w-full ${
        isPinnedMode
          ? "min-h-screen flex flex-col justify-center pt-20 pb-8"
          : "py-10 sm:py-14"
      }`}
    >
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6">
        {/* Project Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-zinc-800/80">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-zinc-500">
                PROJECT {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-6 bg-zinc-800" aria-hidden="true" />
              <span className="font-mono text-xs text-zinc-400">
                {project.screens.length} Screens
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-zinc-50">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm sm:text-base text-zinc-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-950 text-xs sm:text-sm font-medium text-zinc-100 hover:bg-white hover:text-zinc-950 hover:border-white transition"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        style={{
          perspective: modeConfig ? `${modeConfig.perspective}px` : undefined,
        }}
        className={`relative w-full mt-4 sm:mt-6 ${
          isPinnedMode
            ? "overflow-hidden py-8 lg:py-10"
            : "screenshot-scroll overflow-x-auto snap-x snap-mandatory py-4"
        }`}
      >
        <div
          ref={trackRef}
          style={{
            transformStyle: isPinnedMode ? "preserve-3d" : undefined,
          }}
          className={`flex items-center ${
            isPinnedMode
              ? "gap-6 lg:gap-10 w-max will-change-transform"
              : "gap-4 w-max px-4 sm:px-6"
          }`}
        >
          {project.screens.map((src, screenIdx) => (
            <button
              key={screenIdx}
              ref={(el) => {
                cardRefs.current[screenIdx] = el;
              }}
              type="button"
              onClick={() => onOpenLightbox(project, screenIdx)}
              onMouseEnter={(e) =>
                applyHover3D(screenIdx, e.clientX, e.clientY, true)
              }
              onMouseMove={(e) =>
                applyHover3D(screenIdx, e.clientX, e.clientY, false)
              }
              onMouseLeave={() => resetHover3D(screenIdx)}
              aria-label={`Inspect ${project.screenLabel} screen ${screenIdx + 1}`}
              style={{ transformStyle: "preserve-3d" }}
              className={`group/shot relative shrink-0 focus:outline-none hover:!z-[90] focus-visible:!z-[90] ${
                isPinnedMode ? "" : "snap-center"
              }`}
            >
              <div
                ref={(el) => {
                  surfaceRefs.current[screenIdx] = el;
                }}
                style={{
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                className={`relative rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden group-focus-visible/shot:ring-2 group-focus-visible/shot:ring-white/60 ${
                  isPinnedMode
                    ? ""
                    : "shadow-xl transition-[transform,border-color,box-shadow] duration-300 group-hover/shot:border-zinc-500"
                }`}
              >
                <img
                  src={src}
                  alt={`${project.screenLabel} screen ${screenIdx + 1}`}
                  loading={isPinnedMode ? "eager" : "lazy"}
                  className="h-[340px] sm:h-[400px] lg:h-[clamp(350px,54vh,490px)] w-auto object-contain select-none pointer-events-none"
                />
                <div
                  ref={(el) => {
                    sheenRefs.current[screenIdx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                />
                <span
                  className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-lg bg-black/75 border border-white/15 text-zinc-200 opacity-0 group-hover/shot:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <FiMaximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Controls & Progress Footer */}
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 mt-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span
            ref={counterRef}
            className="font-mono text-xs text-zinc-300 shrink-0"
          >
            {formatCounter(1, project.screens.length)}
          </span>
          {isPinnedMode ? (
            <div className="h-[2px] w-full max-w-xs bg-zinc-800 rounded-full overflow-hidden">
              <div
                ref={progressFillRef}
                className="h-full w-full bg-zinc-100 origin-left will-change-transform"
                style={{ transform: "scaleX(0.03)" }}
              />
            </div>
          ) : (
            <span className="font-mono text-xs text-zinc-500 truncate">
              Swipe or tap any screen to inspect
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isPinnedMode && (
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-zinc-500 mr-2">
              Scroll to explore
            </span>
          )}
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={`Previous ${project.screenLabel} screenshot`}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-zinc-600 transition"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={`Next ${project.screenLabel} screenshot`}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-zinc-600 transition"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [lightboxGallery, setLightboxGallery] = useState(null);
  const [galleryMode, setGalleryMode] = useState(getGalleryMode);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const queries = [
      window.matchMedia("(min-width: 1024px)"),
      window.matchMedia("(min-width: 768px)"),
      window.matchMedia("(prefers-reduced-motion: reduce)"),
    ];

    const handleChange = () => {
      setGalleryMode(getGalleryMode());
    };

    queries.forEach((mq) => mq.addEventListener("change", handleChange));
    return () => {
      queries.forEach((mq) => mq.removeEventListener("change", handleChange));
    };
  }, []);

  const handleOpenLightbox = useCallback((project, index) => {
    setLightboxGallery({
      title: project.title,
      screens: project.screens,
      index,
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxGallery(null);
  }, []);

  const handleChangeIndex = useCallback((nextIndex) => {
    setLightboxGallery((prev) => (prev ? { ...prev, index: nextIndex } : null));
  }, []);

  return (
    <section
      id="projects"
      className="pt-16 sm:pt-24 pb-8 border-t border-zinc-900 bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="flex flex-col max-w-2xl text-left items-start">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400/90 mb-3">
                03 / Projects
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                Featured Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Scroll through each project to inspect interface screens in depth, or click any screen to enlarge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-700/80 bg-zinc-900/80 text-xs sm:text-sm font-medium text-zinc-100 hover:bg-white hover:text-zinc-950 hover:border-white transition shadow-sm"
              >
                <FiChevronsDown className="w-4 h-4" />
                <span>Skip Projects</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-zinc-800 bg-zinc-950 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white hover:border-zinc-600 transition"
              >
                <span>Contact</span>
                <FiArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="divide-y divide-zinc-900">
        {projects.map((project, index) => (
          <ProjectShowcase3D
            key={project.id}
            project={project}
            index={index}
            galleryMode={galleryMode}
            onOpenLightbox={handleOpenLightbox}
          />
        ))}
      </div>

      <ScreenshotLightbox
        gallery={lightboxGallery}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeIndex}
      />
    </section>
  );
}

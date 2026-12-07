import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlobFallbackSVG from "./mascot/BlobFallbackSVG";
import {
  MASCOT_STATES,
  prefersReducedMotion,
  supportsWebGL,
} from "./mascot/mascotConfig";

gsap.registerPlugin(ScrollTrigger);

const BlobCanvas = lazy(() => import("./mascot/BlobCanvas"));

export default function BlobMascot() {
  const wrapperRef = useRef(null);
  const moveTlRef = useRef(null);
  const timersRef = useRef([]);
  const activeSectionRef = useRef("top");
  const lastCelebrateRef = useRef(0);

  const [webglReady] = useState(supportsWebGL);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const [animState, setAnimState] = useState(MASCOT_STATES.IDLE);
  const [stateKey, setStateKey] = useState(0);
  const [lookTarget, setLookTarget] = useState(0);
  const [bubbleText, setBubbleText] = useState("");
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [bubbleAlign, setBubbleAlign] = useState("right");

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const triggerState = useCallback((nextState, nextLook = 0) => {
    setAnimState(nextState);
    setLookTarget(nextLook);
    setStateKey((k) => k + 1);
  }, []);

  const showBubble = useCallback(
    (text, autoHideMs = 0, align = "right") => {
      setBubbleAlign(align);
      setBubbleText(text);
      setBubbleVisible(true);
      if (autoHideMs > 0) {
        scheduleTimer(() => {
          setBubbleVisible(false);
        }, autoHideMs);
      }
    },
    [scheduleTimer]
  );

  // Sync reduced motion and viewport breakpoint changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 767px)");

    const onMotionChange = () => setReducedMotion(motionMq.matches);
    const onMobileChange = () => setIsMobile(mobileMq.matches);

    motionMq.addEventListener("change", onMotionChange);
    mobileMq.addEventListener("change", onMobileChange);

    return () => {
      motionMq.removeEventListener("change", onMotionChange);
      mobileMq.removeEventListener("change", onMobileChange);
    };
  }, []);

  // Curved jump transition between screen edge anchors
  const jumpToAnchor = useCallback(
    (getTargetPos, options = {}) => {
      const el = wrapperRef.current;
      if (!el) return;

      const {
        arcHeight = 76,
        duration = 0.72,
        onArrive,
        skipJumpAnim = false,
      } = options;

      if (moveTlRef.current) {
        moveTlRef.current.kill();
        moveTlRef.current = null;
      }

      const { x: targetX, y: targetY } = getTargetPos();

      if (reducedMotion || isMobile) {
        gsap.set(el, { x: targetX, y: targetY });
        if (onArrive) onArrive();
        return;
      }

      const currentX = Number(gsap.getProperty(el, "x")) || targetX;
      const currentY = Number(gsap.getProperty(el, "y")) || targetY;
      const horizontalDist = Math.abs(targetX - currentX);
      const smoothDuration = Math.max(
        duration,
        Math.min(1.25, 0.72 + horizontalDist / 1900)
      );
      const peakY = Math.max(76, Math.min(currentY, targetY) - arcHeight);

      if (!skipJumpAnim) {
        triggerState(MASCOT_STATES.JUMP, targetX > currentX ? 0.6 : -0.6);
      }

      const tl = gsap.timeline({
        onComplete: () => {
          moveTlRef.current = null;
          if (onArrive) onArrive();
        },
      });

      // Single continuous horizontal glide (no mid-air stop or horizontal bounce)
      // paired with a smooth vertical parabolic arc
      tl.to(
        el,
        {
          x: targetX,
          duration: smoothDuration,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          el,
          {
            y: peakY,
            duration: smoothDuration * 0.46,
            ease: "sine.out",
          },
          0
        )
        .to(
          el,
          {
            y: targetY,
            duration: smoothDuration * 0.54,
            ease: "sine.in",
          },
          smoothDuration * 0.46
        );

      moveTlRef.current = tl;
    },
    [isMobile, reducedMotion, triggerState]
  );

  // Scroll-synchronized journey across all portfolio sections
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const getSize = () => (window.innerWidth < 768 ? 84 : window.innerWidth < 1024 ? 120 : 144);

    const anchors = {
      top: () => {
        const s = getSize();
        return {
          x: Math.max(16, window.innerWidth - s - (window.innerWidth < 768 ? 14 : 36)),
          y: Math.max(88, window.innerHeight - s - (window.innerWidth < 768 ? 18 : 28)),
        };
      },
      about: () => {
        const s = getSize();
        return window.innerWidth < 768
          ? { x: window.innerWidth - s - 14, y: window.innerHeight - s - 18 }
          : { x: 24, y: Math.max(120, window.innerHeight - s - 46) };
      },
      experience: () => {
        const s = getSize();
        return {
          x: Math.max(16, window.innerWidth - s - (window.innerWidth < 768 ? 14 : 28)),
          y: Math.max(120, window.innerHeight - s - (window.innerWidth < 768 ? 18 : 42)),
        };
      },
      projects: () => {
        const s = getSize();
        return window.innerWidth < 768
          ? { x: window.innerWidth - s - 14, y: window.innerHeight - s - 18 }
          : { x: 20, y: Math.max(140, window.innerHeight - s - 22) };
      },
      skills: () => {
        const s = getSize();
        return {
          x: Math.max(16, window.innerWidth - s - (window.innerWidth < 768 ? 14 : 18)),
          y: Math.max(120, window.innerHeight - s - (window.innerWidth < 768 ? 18 : 46)),
        };
      },
      contact: () => {
        const s = getSize();
        return {
          x: Math.max(16, window.innerWidth - s - (window.innerWidth < 768 ? 14 : 32)),
          y: Math.max(120, window.innerHeight - s - (window.innerWidth < 768 ? 18 : 26)),
        };
      },
    };

    const enterSection = (sectionId) => {
      activeSectionRef.current = sectionId;
      clearTimers();
      setBubbleVisible(false);

      switch (sectionId) {
        case "top": {
          jumpToAnchor(anchors.top, {
            arcHeight: 45,
            duration: 0.65,
            skipJumpAnim: true,
            onArrive: () => {
              triggerState(MASCOT_STATES.WAVE, -0.35);
              if (!reducedMotion) {
                showBubble("Hi! Welcome!", 3600, "right");
              }
              scheduleTimer(() => {
                if (activeSectionRef.current === "top") {
                  triggerState(MASCOT_STATES.IDLE, -0.2);
                }
              }, 1600);
            },
          });
          break;
        }

        case "about": {
          jumpToAnchor(anchors.about, {
            arcHeight: 82,
            duration: 0.72,
            onArrive: () => {
              triggerState(MASCOT_STATES.CURIOUS, 0.9);
              scheduleTimer(() => {
                if (activeSectionRef.current === "about") {
                  triggerState(MASCOT_STATES.IDLE, 0.5);
                }
              }, 2200);
            },
          });
          break;
        }

        case "experience": {
          jumpToAnchor(anchors.experience, {
            arcHeight: 74,
            duration: 0.68,
            onArrive: () => {
              triggerState(MASCOT_STATES.CURIOUS, -0.8);
              scheduleTimer(() => {
                if (activeSectionRef.current === "experience") {
                  triggerState(MASCOT_STATES.IDLE, -0.4);
                }
              }, 1900);
            },
          });
          break;
        }

        case "projects": {
          jumpToAnchor(anchors.projects, {
            arcHeight: 84,
            duration: 0.75,
            onArrive: () => {
              triggerState(MASCOT_STATES.CURIOUS, 0.75);
              scheduleTimer(() => {
                if (activeSectionRef.current === "projects") {
                  triggerState(MASCOT_STATES.IDLE, 0.55);
                }
              }, 1400);
            },
          });
          break;
        }

        case "skills": {
          jumpToAnchor(anchors.skills, {
            arcHeight: 76,
            duration: 0.7,
            onArrive: () => {
              triggerState(MASCOT_STATES.PEEK, -0.75);
              scheduleTimer(() => {
                if (activeSectionRef.current === "skills") {
                  triggerState(MASCOT_STATES.CURIOUS, -0.9);
                }
              }, 1100);
              scheduleTimer(() => {
                if (activeSectionRef.current === "skills") {
                  triggerState(MASCOT_STATES.WAVE, -0.5);
                }
              }, 2200);
              scheduleTimer(() => {
                if (activeSectionRef.current === "skills") {
                  triggerState(MASCOT_STATES.IDLE, -0.35);
                }
              }, 3400);
            },
          });
          break;
        }

        case "contact": {
          jumpToAnchor(anchors.contact, {
            arcHeight: 70,
            duration: 0.72,
            onArrive: () => {
              triggerState(MASCOT_STATES.SIT, -0.35);
              scheduleTimer(() => {
                if (activeSectionRef.current === "contact") {
                  triggerState(MASCOT_STATES.GOODBYE, -0.35);
                  showBubble("Let's build something!", 0, "right");
                }
              }, 550);
            },
          });
          break;
        }

        default:
          break;
      }
    };

    const ctx = gsap.context(() => {
      // Initial entrance position in Hero (skip drop-in if loaded mid-page)
      const heroPos = anchors.top();
      if (reducedMotion || window.scrollY >= 120) {
        gsap.set(el, { x: heroPos.x, y: heroPos.y });
        triggerState(MASCOT_STATES.IDLE, -0.2);
      } else {
        gsap.set(el, { x: heroPos.x, y: window.innerHeight + 40 });
        gsap.to(el, {
          y: heroPos.y,
          duration: 0.9,
          ease: "bounce.out",
          onStart: () => {
            triggerState(MASCOT_STATES.ENTRANCE, -0.25);
          },
          onComplete: () => {
            if (activeSectionRef.current === "top") {
              triggerState(MASCOT_STATES.WAVE, -0.35);
              showBubble("Hi! Welcome!", 3600, "right");
              scheduleTimer(() => {
                if (activeSectionRef.current === "top") {
                  triggerState(MASCOT_STATES.IDLE, -0.2);
                }
              }, 1700);
            }
          },
        });
      }

      const sectionIds = [
        "top",
        "about",
        "experience",
        "projects",
        "skills",
        "contact",
      ];

      sectionIds.forEach((id) => {
        const secEl = document.getElementById(id);
        if (!secEl) return;

        ScrollTrigger.create({
          trigger: secEl,
          start: "top 55%",
          end: "bottom 45%",
          refreshPriority: -1,
          onEnter: () => enterSection(id),
          onEnterBack: () => enterSection(id),
        });
      });
    });

    const handleResize = () => {
      const currentAnchor = anchors[activeSectionRef.current] || anchors.top;
      const { x, y } = currentAnchor();
      gsap.set(el, { x, y });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimers();
      if (moveTlRef.current) {
        moveTlRef.current.kill();
      }
      ctx.revert();
    };
  }, [
    clearTimers,
    jumpToAnchor,
    reducedMotion,
    scheduleTimer,
    showBubble,
    triggerState,
  ]);

  // React briefly when a project screenshot reaches center
  useEffect(() => {
    const onScreenshotCenter = () => {
      if (reducedMotion || activeSectionRef.current !== "projects") return;

      const now = Date.now();
      if (now - lastCelebrateRef.current < 1100) return;
      lastCelebrateRef.current = now;

      triggerState(MASCOT_STATES.CELEBRATE, 0.75);
      scheduleTimer(() => {
        if (activeSectionRef.current === "projects") {
          triggerState(MASCOT_STATES.IDLE, 0.55);
        }
      }, 950);
    };

    window.addEventListener("portfolio:screenshot-center", onScreenshotCenter);
    return () => {
      window.removeEventListener(
        "portfolio:screenshot-center",
        onScreenshotCenter
      );
    };
  }, [reducedMotion, scheduleTimer, triggerState]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[84px] h-[84px] md:w-[120px] md:h-[120px] lg:w-[144px] lg:h-[144px] select-none"
    >
      {/* Small temporary speech bubble */}
      <div
        className={`absolute -top-9 ${
          bubbleAlign === "left" ? "left-1 sm:left-2" : "right-1 sm:right-2"
        } whitespace-nowrap rounded-xl border border-zinc-700/80 bg-zinc-900/95 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-zinc-100 shadow-lg backdrop-blur-md transition-all duration-300 ${
          bubbleVisible && bubbleText
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1.5"
        }`}
      >
        {bubbleText}
      </div>

      {webglReady ? (
        <Suspense
          fallback={
            <BlobFallbackSVG celebrate={animState === MASCOT_STATES.CELEBRATE} />
          }
        >
          <BlobCanvas
            animState={animState}
            stateKey={stateKey}
            lookTarget={lookTarget}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      ) : (
        <BlobFallbackSVG celebrate={animState === MASCOT_STATES.CELEBRATE} />
      )}
    </div>
  );
}

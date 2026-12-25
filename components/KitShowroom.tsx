"use client";

import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { Reveal } from "@/components/Reveal";
import { SectionKicker } from "@/components/SectionKicker";
import { kitsShowcase, type KitItem } from "@/lib/content";

type KitCssVars = CSSProperties & {
  "--kit-accent"?: string;
  "--kit-glow"?: string;
  "--card-accent"?: string;
  "--card-glow"?: string;
};

const SPEEDS = [0.5, 1, 1.5] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function waitForVideoFrame(video: HTMLVideoElement): Promise<void> {
  return new Promise((resolve) => {
    if (video.readyState >= 2) {
      resolve();
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      video.removeEventListener("loadeddata", finish);
      video.removeEventListener("canplay", finish);
      video.removeEventListener("error", finish);
      window.clearTimeout(timer);
      resolve();
    };

    const timer = window.setTimeout(finish, 5000);
    video.addEventListener("loadeddata", finish);
    video.addEventListener("canplay", finish);
    video.addEventListener("error", finish);
  });
}

type KitCollectionCardProps = {
  kit: KitItem;
  index: number;
  isActive: boolean;
  isSectionReady: boolean;
  reduceMotion: boolean;
  onSelect: (index: number) => void;
};

function KitCollectionCard({
  kit,
  index,
  isActive,
  isSectionReady,
  reduceMotion,
  onSelect,
}: KitCollectionCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const firstShot = kit.shots[0];

  const startPreview = useCallback(() => {
    if (reduceMotion) return;
    const video = videoRef.current;
    if (!video) return;
    const promise = video.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {});
    }
  }, [reduceMotion]);

  const stopPreview = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  }, []);

  const cardStyle: KitCssVars = {
    "--card-accent": kit.palette.accent,
    "--card-glow": kit.palette.glow,
  };

  return (
    <Reveal className="kit-card-wrap" delay={index * 0.06}>
      <button
        type="button"
        className={`kit-card${isActive ? " is-selected" : ""}`}
        style={cardStyle}
        onPointerEnter={startPreview}
        onPointerLeave={stopPreview}
        onFocus={startPreview}
        onBlur={stopPreview}
        onClick={() => {
          stopPreview();
          onSelect(index);
        }}
        aria-label={`Ver ${kit.label} en el showroom 360°`}
      >
        <span className="kit-card-media">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            src={isSectionReady ? `${firstShot.video}#t=0.001` : undefined}
            aria-hidden="true"
          />
          <span className="kit-card-num">{kit.number}</span>
          <span className="kit-card-play">360° · PLAY</span>
        </span>
        <span className="kit-card-body">
          <small>{kit.english}</small>
          <h3>{kit.name}</h3>
          <p>{kit.editorial.title}</p>
          <span className="kit-card-cta">
            Ver en showroom
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </span>
      </button>
    </Reveal>
  );
}

export function KitShowroom() {
  const reduceMotion = Boolean(useReducedMotion());
  const kits = kitsShowcase.kits;

  const sectionRef = useRef<HTMLElement | null>(null);
  const showroomAnchorRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [isSectionReady, setIsSectionReady] = useState(false);
  const [kitIndex, setKitIndex] = useState(0);
  const [shotIndex, setShotIndex] = useState(0);
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [autoMode, setAutoMode] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);

  const activeSlotRef = useRef<0 | 1>(0);
  const currentKeyRef = useRef("");
  const loadTokenRef = useRef(0);
  const cleanupTimerRef = useRef<number | null>(null);
  const pendingSyncTimeRef = useRef<number | undefined>(undefined);
  const speedRef = useRef<number>(SPEEDS[1]);
  const scrubRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startTime: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startTime: 0,
  });

  const currentKit = kits[kitIndex];
  const currentShot = currentKit.shots[shotIndex];
  const currentSpeed = SPEEDS[speedIndex];
  speedRef.current = currentSpeed;

  const getActiveVideo = useCallback((): HTMLVideoElement | null => {
    return activeSlotRef.current === 0 ? videoARef.current : videoBRef.current;
  }, []);

  const safePlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    try {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {
          if (!scrubRef.current.active) {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          }
        });
      }
    } catch {
      setAutoplayBlocked(true);
      setIsPlaying(false);
    }
  }, []);

  // Activa la carga de videos solo cuando el usuario se aproxima a #uniformes
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#uniformes") {
      setIsSectionReady(true);
      return;
    }

    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setIsSectionReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsSectionReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Motor Dual-Buffer: precarga el video entrante y realiza crossfade sin parpadeo
  useEffect(() => {
    if (!isSectionReady) return;

    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const slots: [HTMLVideoElement, HTMLVideoElement] = [videoA, videoB];
    const src = currentShot.video;
    const syncTime = pendingSyncTimeRef.current;
    pendingSyncTimeRef.current = undefined;

    if (src === currentKeyRef.current) {
      if (!reduceMotion) safePlay(slots[activeSlotRef.current]);
      return;
    }

    const token = ++loadTokenRef.current;
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }

    const incomingIndex: 0 | 1 = activeSlotRef.current === 0 ? 1 : 0;
    const incoming = slots[incomingIndex];
    const outgoing = slots[activeSlotRef.current];

    setIsLoading(true);
    setAutoplayBlocked(false);

    try {
      outgoing.pause();
      incoming.pause();
      incoming.muted = true;
      incoming.src = src;
      incoming.load();
    } catch {
      setIsLoading(false);
      setAutoplayBlocked(true);
      return;
    }

    void waitForVideoFrame(incoming).then(() => {
      if (token !== loadTokenRef.current) return;

      if (
        typeof syncTime === "number" &&
        Number.isFinite(incoming.duration) &&
        incoming.duration > 0
      ) {
        try {
          incoming.currentTime = clamp(syncTime, 0, incoming.duration - 0.05);
        } catch {
          // Algunos navegadores bloquean el seek antes del primer play
        }
      }

      incoming.playbackRate = speedRef.current;
      activeSlotRef.current = incomingIndex;
      currentKeyRef.current = src;

      setActiveSlot(incomingIndex);
      setSweepKey((value) => value + 1);
      setIsLoading(false);

      if (!reduceMotion) {
        safePlay(incoming);
      } else {
        setIsPlaying(false);
      }
    });

    cleanupTimerRef.current = window.setTimeout(() => {
      if (token !== loadTokenRef.current) return;
      if (activeSlotRef.current !== incomingIndex) return;
      try {
        outgoing.pause();
        outgoing.removeAttribute("src");
        outgoing.load();
      } catch {
        // Ignorar si el elemento ya fue desmontado
      }
    }, 1800);

    return () => {
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
        cleanupTimerRef.current = null;
      }
    };
  }, [currentShot.video, isSectionReady, reduceMotion, safePlay]);

  // Sincroniza velocidad en ambos buffers
  useEffect(() => {
    const rate = SPEEDS[speedIndex];
    if (videoARef.current) videoARef.current.playbackRate = rate;
    if (videoBRef.current) videoBRef.current.playbackRate = rate;
  }, [speedIndex]);

  // Auto-Pasarela: recorre tomas y equipaciones cada 9 s
  useEffect(() => {
    if (!autoMode || reduceMotion) return;

    const timer = window.setInterval(() => {
      setShotIndex((prevShot) => {
        const shotsLength = kits[kitIndex].shots.length;
        if (prevShot < shotsLength - 1) {
          const activeVideo = getActiveVideo();
          pendingSyncTimeRef.current = activeVideo?.currentTime ?? 0;
          return prevShot + 1;
        }
        pendingSyncTimeRef.current = 0;
        setKitIndex((prevKit) => (prevKit + 1) % kits.length);
        return 0;
      });
    }, 9000);

    return () => window.clearInterval(timer);
  }, [autoMode, getActiveVideo, kitIndex, kits, reduceMotion]);

  const selectKit = useCallback(
    (nextIndex: number, nextShot = 0) => {
      const normalized = ((nextIndex % kits.length) + kits.length) % kits.length;
      const clampedShot = clamp(nextShot, 0, kits[normalized].shots.length - 1);
      pendingSyncTimeRef.current = 0;
      setKitIndex(normalized);
      setShotIndex(clampedShot);
    },
    [kits],
  );

  const selectShot = useCallback(
    (nextShot: number) => {
      const shots = kits[kitIndex].shots;
      const normalized = ((nextShot % shots.length) + shots.length) % shots.length;
      if (normalized === shotIndex) return;
      const activeVideo = getActiveVideo();
      pendingSyncTimeRef.current = activeVideo?.currentTime ?? 0;
      setShotIndex(normalized);
    },
    [getActiveVideo, kitIndex, kits, shotIndex],
  );

  const handleCollectionSelect = useCallback(
    (index: number) => {
      selectKit(index, 0);
      showroomAnchorRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reduceMotion, selectKit],
  );

  const handleTogglePlay = useCallback(() => {
    const video = getActiveVideo();
    if (!video) return;
    if (video.paused) {
      setAutoplayBlocked(false);
      safePlay(video);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [getActiveVideo, safePlay]);

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (index + 1) % kits.length;
        selectKit(next, 0);
        tabRefs.current[next]?.focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = (index - 1 + kits.length) % kits.length;
        selectKit(prev, 0);
        tabRefs.current[prev]?.focus();
      }
    },
    [kits.length, selectKit],
  );

  const updateZoomOrigin = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = clamp(((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100, 0, 100);
    const y = clamp(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100, 0, 100);
    stage.style.setProperty("--zoom-x", `${x.toFixed(1)}%`);
    stage.style.setProperty("--zoom-y", `${y.toFixed(1)}%`);
  }, []);

  const handleStagePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("button")) return;

      const video = getActiveVideo();
      if (!video) return;

      scrubRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startTime: video.currentTime || 0,
      };
      video.pause();
      setIsPlaying(false);
      setIsScrubbing(true);
      setAutoplayBlocked(false);

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture puede no estar disponible en algunos navegadores
      }
    },
    [getActiveVideo],
  );

  const handleStagePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      updateZoomOrigin(event);

      const scrub = scrubRef.current;
      if (!scrub.active || scrub.pointerId !== event.pointerId) return;

      const video = getActiveVideo();
      const stage = stageRef.current;
      if (!video || !stage) return;

      const duration =
        Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
      const delta =
        ((event.clientX - scrub.startX) / Math.max(stage.clientWidth, 1)) * duration;
      let nextTime = (scrub.startTime + delta) % duration;
      if (nextTime < 0) nextTime += duration;

      try {
        video.currentTime = nextTime;
      } catch {
        // Ignorar errores de seek durante buffering
      }
    },
    [getActiveVideo, updateZoomOrigin],
  );

  const endScrubbing = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const scrub = scrubRef.current;
    if (!scrub.active) return;
    if (scrub.pointerId !== null && event.pointerId !== scrub.pointerId) return;

    scrubRef.current.active = false;
    scrubRef.current.pointerId = null;
    setIsScrubbing(false);

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignorar si la captura ya fue liberada
    }
  }, []);

  const specRows = useMemo(
    () => [
      { label: "Corte", value: currentKit.specs.cut },
      { label: "Colores", value: currentKit.specs.colors },
      { label: "Material", value: currentKit.specs.fabric },
      { label: "Tecnología", value: currentKit.specs.technology },
      { label: "Cuello", value: currentKit.specs.collar },
      { label: "Manga", value: currentKit.specs.sleeve },
      { label: "Detalle", value: currentKit.specs.detail },
    ],
    [currentKit.specs],
  );

  const sectionStyle: KitCssVars = {
    "--kit-accent": currentKit.palette.accent,
    "--kit-glow": currentKit.palette.glow,
  };

  return (
    <section
      ref={sectionRef}
      className="section kits-section"
      id="uniformes"
      style={sectionStyle}
      aria-label="Indumentaria oficial de Madison Sporting Club"
    >
      <div className="kits-showroom-anchor" ref={showroomAnchorRef}>
        <SectionKicker index="05" label={kitsShowcase.kicker} light />

        <div className="intro-grid kits-intro">
          <Reveal>
            <p className="overline gold-text">{kitsShowcase.overline}</p>
            <AccentTitle text={kitsShowcase.title} as="h2" className="kits-title" />
          </Reveal>
          <Reveal className="intro-copy kits-intro-copy" delay={0.1}>
            <p>{kitsShowcase.lead}</p>
          </Reveal>
        </div>

        <div className="kit-tabs" role="tablist" aria-label="Equipaciones oficiales">
          {kits.map((kit, index) => {
            const selected = index === kitIndex;
            return (
              <button
                key={kit.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                className="kit-tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectKit(index, 0)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <em>{kit.number}</em>
                <strong>{kit.name}</strong>
                <small>{kit.english}</small>
              </button>
            );
          })}
        </div>

        <div className="kit-showroom-grid">
          <div
            ref={stageRef}
            className={`kit-stage${zoomed ? " is-zoomed" : ""}${isScrubbing ? " is-scrubbing" : ""}`}
            aria-label={`Visor 360° de ${currentKit.label}, toma ${currentShot.label}. Arrastra horizontalmente para girar la prenda.`}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={endScrubbing}
            onPointerCancel={endScrubbing}
            onLostPointerCapture={endScrubbing}
          >
            <div className="kit-video-bank" aria-hidden="true">
              <video
                ref={videoARef}
                className={`kit-video${activeSlot === 0 ? " is-active" : ""}`}
                muted
                loop
                playsInline
                preload="auto"
                onPlay={() => {
                  if (activeSlotRef.current === 0) {
                    setIsPlaying(true);
                    setAutoplayBlocked(false);
                  }
                }}
                onPause={() => {
                  if (activeSlotRef.current === 0) setIsPlaying(false);
                }}
              />
              <video
                ref={videoBRef}
                className={`kit-video${activeSlot === 1 ? " is-active" : ""}`}
                muted
                loop
                playsInline
                preload="auto"
                onPlay={() => {
                  if (activeSlotRef.current === 1) {
                    setIsPlaying(true);
                    setAutoplayBlocked(false);
                  }
                }}
                onPause={() => {
                  if (activeSlotRef.current === 1) setIsPlaying(false);
                }}
              />
            </div>

            <div className="kit-stage-floor" aria-hidden="true" />
            {sweepKey > 0 && !reduceMotion && (
              <div key={sweepKey} className="kit-stage-sweep" aria-hidden="true" />
            )}

            <div className="kit-stage-topbar">
              <span>
                {currentKit.number} · {currentKit.name}
              </span>
              <span>{currentShot.label}</span>
            </div>

            <div className="kit-stage-hint">Arrastra para girar 360°</div>

            <div
              className={`kit-stage-loader${isLoading ? " is-visible" : ""}`}
              role="status"
              aria-live="polite"
            >
              <div className="kit-stage-spinner" aria-hidden="true" />
              <p>Cargando render 3D</p>
            </div>

            <div className={`kit-stage-gate${autoplayBlocked ? " is-visible" : ""}`}>
              <p>El navegador pausó la reproducción</p>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => {
                  setAutoplayBlocked(false);
                  safePlay(getActiveVideo());
                }}
              >
                <Play size={14} aria-hidden="true" />
                Reanudar video
              </button>
            </div>
          </div>

          <article className="kit-panel" aria-live="polite">
            <div className="kit-panel-number">{currentKit.number}</div>
            <p className="kit-panel-eyebrow">{currentKit.editorial.eyebrow}</p>
            <h3>{currentKit.editorial.title}</h3>
            <p className="kit-panel-body">{currentKit.editorial.body}</p>

            <dl className="kit-specs">
              {specRows.map((spec) => (
                <div className="kit-spec" key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="kit-panel-highlight">{currentKit.editorial.highlight}</div>
          </article>

          <div className="kit-controls">
            <div
              className="kit-controls-group"
              role="group"
              aria-label="Tomas disponibles"
            >
              <span className="kit-controls-label">Toma</span>
              <div className="kit-shot-tabs">
                {currentKit.shots.map((shot, index) => (
                  <button
                    key={shot.id}
                    type="button"
                    className="kit-ctrl-btn kit-shot-btn"
                    aria-pressed={index === shotIndex}
                    onClick={() => selectShot(index)}
                  >
                    {shot.short}
                  </button>
                ))}
              </div>
            </div>

            <div className="kit-controls-group">
              <button
                type="button"
                className="kit-ctrl-btn kit-ctrl-icon"
                aria-label="Equipación anterior"
                onClick={() => selectKit(kitIndex - 1, 0)}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="kit-ctrl-btn kit-ctrl-icon"
                aria-label="Equipación siguiente"
                onClick={() => selectKit(kitIndex + 1, 0)}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="kit-controls-group kit-controls-actions">
              <button
                type="button"
                className="kit-ctrl-btn"
                onClick={handleTogglePlay}
              >
                {isPlaying ? (
                  <Pause size={13} aria-hidden="true" />
                ) : (
                  <Play size={13} aria-hidden="true" />
                )}
                {isPlaying ? "Pausa" : "Reproducir"}
              </button>

              <button
                type="button"
                className="kit-ctrl-btn"
                onClick={() => setSpeedIndex((prev) => (prev + 1) % SPEEDS.length)}
              >
                <Gauge size={13} aria-hidden="true" />
                {currentSpeed.toFixed(1)}× Velocidad
              </button>

              <button
                type="button"
                className="kit-ctrl-btn"
                aria-pressed={zoomed}
                onClick={() => setZoomed((prev) => !prev)}
              >
                <ZoomIn size={13} aria-hidden="true" />
                1.35× Zoom
              </button>

              {!reduceMotion && (
                <button
                  type="button"
                  className="kit-ctrl-btn"
                  aria-pressed={autoMode}
                  onClick={() => setAutoMode((prev) => !prev)}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  Auto-Pasarela
                </button>
              )}
            </div>

            <span className="kit-controls-spacer" />

            <span className="kit-controls-status">
              <b>{currentKit.number}</b> / {currentKit.name} · {currentShot.short}
            </span>
          </div>
        </div>
      </div>

      <div className="kit-collection">
        <div className="intro-grid kits-collection-head">
          <Reveal>
            <p className="overline gold-text">{kitsShowcase.collectionOverline}</p>
            <AccentTitle text={kitsShowcase.collectionTitle} as="h2" />
          </Reveal>
          <Reveal className="intro-copy kits-intro-copy" delay={0.1}>
            <p>{kitsShowcase.collectionLead}</p>
          </Reveal>
        </div>

        <div className="kit-card-grid">
          {kits.map((kit, index) => (
            <KitCollectionCard
              key={kit.id}
              kit={kit}
              index={index}
              isActive={index === kitIndex}
              isSectionReady={isSectionReady}
              reduceMotion={reduceMotion}
              onSelect={handleCollectionSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

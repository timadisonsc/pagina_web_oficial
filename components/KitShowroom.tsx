"use client";

import Image from "next/image";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, RotateCw } from "lucide-react";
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

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

type KitCollectionCardProps = {
  kit: KitItem;
  index: number;
  isActive: boolean;
  canHover: boolean;
  reduceMotion: boolean;
  onSelect: (index: number) => void;
};

function KitCollectionCard({
  kit,
  index,
  isActive,
  canHover,
  reduceMotion,
  onSelect,
}: KitCollectionCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | undefined>(undefined);
  const [previewReady, setPreviewReady] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const firstShot = kit.shots[0];

  const startPreview = useCallback(() => {
    if (!canHover || reduceMotion) return;
    setIsHovering(true);

    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }

    // Espera breve para evitar descargas accidentales al mover el cursor sobre la grilla
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      if (!previewSrc) {
        setPreviewSrc(firstShot.video);
        return;
      }
      const video = videoRef.current;
      if (video) {
        const promise = video.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {});
        }
      }
    }, 220);
  }, [canHover, firstShot.video, previewSrc, reduceMotion]);

  const stopPreview = useCallback(() => {
    setIsHovering(false);
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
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
        aria-label={`Ver ${kit.label} en la colección en movimiento`}
      >
        <span className="kit-card-media">
          <Image
            src={kit.poster}
            alt={kit.label}
            fill
            quality={80}
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
            className="kit-card-poster"
          />
          {previewSrc && (
            <video
              ref={videoRef}
              className={previewReady && isHovering ? "is-ready" : undefined}
              muted
              loop
              playsInline
              preload="auto"
              src={previewSrc}
              onLoadedData={(event) => {
                setPreviewReady(true);
                if (isHovering) {
                  const promise = event.currentTarget.play();
                  if (promise && typeof promise.catch === "function") {
                    promise.catch(() => {});
                  }
                }
              }}
              aria-hidden="true"
            />
          )}
          <span className="kit-card-num">{kit.number}</span>
          <span className="kit-card-play">360°</span>
        </span>
        <span className="kit-card-body">
          <small>{kit.english}</small>
          <h3>{kit.name}</h3>
          <p>{kit.editorial.title}</p>
          <span className="kit-card-cta">
            Ver en movimiento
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

  const showroomSectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [canHover, setCanHover] = useState(false);
  const [isShowroomReady, setIsShowroomReady] = useState(false);
  const [kitIndex, setKitIndex] = useState(0);
  const [shotIndex, setShotIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const pendingSyncTimeRef = useRef<number | undefined>(undefined);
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

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setCanHover(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const safePlay = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    try {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {
          if (!scrubRef.current.active) {
            setAutoplayBlocked(true);
          }
        });
      }
    } catch {
      setAutoplayBlocked(true);
    }
  }, []);

  // Activa la descarga del video únicamente cuando el usuario se acerca al visor 360°
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.location.hash === "#uniformes" ||
      window.location.hash === "#coleccion"
    ) {
      setIsShowroomReady(true);
      return;
    }

    const node = showroomSectionRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setIsShowroomReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsShowroomReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Carga un único video activo bajo demanda sin duplicar descargas en red
  useEffect(() => {
    if (!isShowroomReady) return;
    const video = videoRef.current;
    if (!video) return;

    setIsLoading(true);
    setVideoReady(false);
    setLoadFailed(false);
    setAutoplayBlocked(false);

    video.muted = true;
    video.playbackRate = 1;
    video.src = currentShot.video;
    video.load();
  }, [currentShot.video, isShowroomReady, retryKey]);

  const selectKit = useCallback(
    (nextIndex: number, nextShot = 0) => {
      const normalized = ((nextIndex % kits.length) + kits.length) % kits.length;
      const clampedShot = clamp(nextShot, 0, kits[normalized].shots.length - 1);
      pendingSyncTimeRef.current = 0;
      setIsShowroomReady(true);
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
      pendingSyncTimeRef.current = videoRef.current?.currentTime ?? 0;
      setIsShowroomReady(true);
      setShotIndex(normalized);
    },
    [kitIndex, kits, shotIndex],
  );

  const handleCollectionSelect = useCallback(
    (index: number) => {
      selectKit(index, 0);
      showroomSectionRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reduceMotion, selectKit],
  );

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

  const handleStagePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("button")) return;

      const video = videoRef.current;
      if (!video || !videoReady) return;

      scrubRef.current = {
        active: true,
        pointerId: event.pointerId,
        startX: event.clientX,
        startTime: video.currentTime || 0,
      };
      video.pause();
      setIsScrubbing(true);
      setAutoplayBlocked(false);

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture puede no estar disponible en algunos navegadores
      }
    },
    [videoReady],
  );

  const handleStagePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const scrub = scrubRef.current;
      if (!scrub.active || scrub.pointerId !== event.pointerId) return;

      const video = videoRef.current;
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
    [],
  );

  const endScrubbing = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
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

      if (!reduceMotion) {
        safePlay(videoRef.current);
      }
    },
    [reduceMotion, safePlay],
  );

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

  const showroomStyle: KitCssVars = {
    "--kit-accent": currentKit.palette.accent,
    "--kit-glow": currentKit.palette.glow,
  };

  return (
    <>
      <section
        className="section kits-collection-section"
        id="uniformes"
        aria-label="Indumentaria oficial de Madison Sporting Club"
      >
        <SectionKicker index="05" label={kitsShowcase.collectionKicker} light />

        <div className="intro-grid kits-intro">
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
              canHover={canHover}
              reduceMotion={reduceMotion}
              onSelect={handleCollectionSelect}
            />
          ))}
        </div>
      </section>

      <section
        ref={showroomSectionRef}
        className="section kits-showroom-section"
        id="coleccion"
        style={showroomStyle}
        aria-label="La colección en movimiento"
      >
        <SectionKicker index="06" label={kitsShowcase.showroomKicker} light />

        <div className="intro-grid kits-intro">
          <Reveal>
            <p className="overline gold-text">{kitsShowcase.showroomOverline}</p>
            <AccentTitle text={kitsShowcase.showroomTitle} as="h2" />
          </Reveal>
          <Reveal className="intro-copy kits-intro-copy" delay={0.1}>
            <p>{kitsShowcase.showroomLead}</p>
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
          <div className="kit-stage-column">
            <div
              ref={stageRef}
              className={`kit-stage${isScrubbing ? " is-scrubbing" : ""}`}
              aria-label={`Visor 360° de ${currentKit.label}, toma ${currentShot.label}. Arrastra horizontalmente para girar la prenda.`}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={endScrubbing}
              onPointerCancel={endScrubbing}
              onLostPointerCapture={endScrubbing}
            >
              <div className="kit-video-bank" aria-hidden="true">
                <Image
                  src={currentKit.poster}
                  alt=""
                  fill
                  quality={80}
                  sizes="(max-width: 1000px) 100vw, 720px"
                  className="kit-stage-poster"
                />
                <video
                  ref={videoRef}
                  className={`kit-video${videoReady ? " is-active" : ""}`}
                  muted
                  loop
                  playsInline
                  preload={isShowroomReady ? "auto" : "none"}
                  onLoadedData={(event) => {
                    const video = event.currentTarget;
                    const syncTime = pendingSyncTimeRef.current;
                    pendingSyncTimeRef.current = undefined;
                    if (
                      typeof syncTime === "number" &&
                      Number.isFinite(video.duration) &&
                      video.duration > 0
                    ) {
                      try {
                        video.currentTime = clamp(syncTime, 0, video.duration - 0.05);
                      } catch {
                        // Algunos navegadores bloquean el seek antes del primer play
                      }
                    }
                    setVideoReady(true);
                    setIsLoading(false);
                    setLoadFailed(false);
                    if (!reduceMotion && !scrubRef.current.active) {
                      safePlay(video);
                    }
                  }}
                  onCanPlay={(event) => {
                    setVideoReady(true);
                    setIsLoading(false);
                    if (
                      !reduceMotion &&
                      !scrubRef.current.active &&
                      event.currentTarget.paused
                    ) {
                      safePlay(event.currentTarget);
                    }
                  }}
                  onPlaying={() => {
                    setVideoReady(true);
                    setIsLoading(false);
                    setLoadFailed(false);
                    setAutoplayBlocked(false);
                  }}
                  onWaiting={() => {
                    if (isShowroomReady && !scrubRef.current.active) {
                      setIsLoading(true);
                    }
                  }}
                  onError={() => {
                    if (isShowroomReady) {
                      setIsLoading(false);
                      setLoadFailed(true);
                    }
                  }}
                />
              </div>

              <div className="kit-stage-floor" aria-hidden="true" />

              <div className="kit-stage-topbar">
                <span>
                  {currentKit.number} · {currentKit.name}
                </span>
                <span>{currentShot.label}</span>
              </div>

              <div className="kit-stage-hint">Arrastra para girar 360°</div>

              <div
                className={`kit-stage-loader${isLoading && !loadFailed ? " is-visible" : ""}`}
                role="status"
                aria-live="polite"
              >
                <div className="kit-stage-spinner" aria-hidden="true" />
                <p>Cargando render 3D</p>
              </div>

              <div className={`kit-stage-gate${loadFailed ? " is-visible" : ""}`}>
                <p>No se pudo cargar el video</p>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => setRetryKey((k) => k + 1)}
                >
                  <RotateCw size={14} aria-hidden="true" />
                  Reintentar
                </button>
              </div>

              <div
                className={`kit-stage-gate${autoplayBlocked && !loadFailed ? " is-visible" : ""}`}
              >
                <p>El navegador pausó la reproducción</p>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => {
                    setAutoplayBlocked(false);
                    safePlay(videoRef.current);
                  }}
                >
                  <Play size={14} aria-hidden="true" />
                  Reanudar video
                </button>
              </div>
            </div>

            <div className="kit-shots-bar" role="group" aria-label="Tomas disponibles">
              <div className="kit-shots-header">
                <span className="kit-shots-label">Selecciona una toma</span>
                <span className="kit-shots-status">
                  <b>{currentKit.number}</b> / {currentKit.name} · {currentShot.label}
                </span>
              </div>
              <div className="kit-shot-tabs">
                {currentKit.shots.map((shot, index) => (
                  <button
                    key={shot.id}
                    type="button"
                    className="kit-shot-btn"
                    aria-pressed={index === shotIndex}
                    onClick={() => selectShot(index)}
                  >
                    {shot.short}
                  </button>
                ))}
              </div>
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
        </div>
      </section>
    </>
  );
}

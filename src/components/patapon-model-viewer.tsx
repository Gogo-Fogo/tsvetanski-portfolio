"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";

const STAGE_COLOR = "#1a1a1a";
const IMG = "/images/projects/patapon-vr";

export type PataponModelClip = {
  clip: string;
  label: string;
};

export type PataponModelEntry = {
  id: string;
  name: string;
  role: string;
  blurb: string;
  modelUrl: string;
  posterUrl: string;
  posterAlt: string;
  sizeLabel: string;
  clips: readonly PataponModelClip[];
};

const MODELS: readonly PataponModelEntry[] = [
  {
    id: "dodonga",
    name: "Dodonga",
    role: "Classic dragon boss",
    blurb: "32.5k triangles. The bevels catch light along the edges of the flat-ink material.",
    modelUrl: "/models/patapon-vr/dodonga.glb",
    posterUrl: `${IMG}/dodonga-poster.webp`,
    posterAlt: "Three-quarter studio view of the Dodonga 3D boss model",
    sizeLabel: "6.3 MB",
    clips: [{ clip: "Dodonga_Motion06_Fitted", label: "Roar & lunge" }],
  },
  {
    id: "treant",
    name: "Treant",
    role: "Forest road guardian",
    blurb: "20.7k triangles and 19 animations. The viewer includes five of those clips.",
    modelUrl: "/models/patapon-vr/treant.glb",
    posterUrl: `${IMG}/treant-poster.webp`,
    posterAlt: "Three-quarter studio view of the Treant forest guardian 3D model",
    sizeLabel: "2.2 MB",
    clips: [
      { clip: "Treant_01_Idle", label: "Idle" },
      { clip: "Treant_02_Walk", label: "Walk" },
      { clip: "Treant_06_SwipeHit", label: "Swipe" },
      { clip: "Treant_10_Roar", label: "Roar" },
      { clip: "Treant_16_FallAsleep", label: "Sleep" },
    ],
  },
];

const loadCanvas = () => import("./patapon-model-canvas");
const PataponModelCanvas = dynamic(loadCanvas, { ssr: false });

export default function PataponModelViewer() {
  const [selectedId, setSelectedId] = useState<string>(MODELS[0].id);
  const [active, setActive] = useState(false);
  const [readyModelUrl, setReadyModelUrl] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeClip, setActiveClip] = useState<string>(MODELS[0].clips[0].clip);
  const stage = useRef<HTMLDivElement>(null);

  const current = MODELS.find((m) => m.id === selectedId) ?? MODELS[0];
  const ready = active && readyModelUrl === current.modelUrl;

  const handleActivate = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    setPaused(prefersReduced);
    setActive(true);
    stage.current?.focus();
  };

  const handleSelectModel = (model: PataponModelEntry) => {
    if (model.id === selectedId) return;
    setSelectedId(model.id);
    setActiveClip(model.clips[0].clip);
    setReadyModelUrl(null);
  };

  const handleReady = useCallback(() => {
    setReadyModelUrl(current.modelUrl);
  }, [current.modelUrl]);

  return (
    <div className="space-y-3">
      {/* Model selector */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Select 3D model">
        {MODELS.map((model) => {
          const isSelected = model.id === current.id;
          return (
            <button
              key={model.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectModel(model)}
              onPointerEnter={() => {
                if (active) void loadCanvas();
              }}
              className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isSelected
                  ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                  : "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:border-[var(--foreground)]"
              }`}
            >
              {model.name}{" "}
              <span className={isSelected ? "opacity-75" : "text-[var(--muted)]"}>· {model.role}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive 3D stage */}
      <div
        ref={stage}
        tabIndex={-1}
        className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border)] outline-none sm:aspect-[16/9]"
        style={{ background: STAGE_COLOR }}
      >
        {active ? (
          <div className="absolute inset-0">
            <PataponModelCanvas
              modelUrl={current.modelUrl}
              activeClip={activeClip}
              paused={paused}
              reducedMotion={reducedMotion}
              label={current.name}
              onReady={handleReady}
            />
          </div>
        ) : null}

        {!ready ? (
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={current.posterUrl}
              alt={current.posterAlt}
              fill
              sizes="(min-width: 900px) 840px, 100vw"
              className="object-contain"
            />
          </div>
        ) : null}

        {!active ? (
          <div className="absolute inset-x-0 top-0 flex justify-center p-4">
            <button
              type="button"
              onClick={handleActivate}
              onPointerEnter={() => void loadCanvas()}
              onFocus={() => void loadCanvas()}
              className="min-h-11 rounded-full border border-white/40 bg-black/75 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View in 3D <span className="font-normal text-white/70">· {current.sizeLabel}</span>
            </button>
          </div>
        ) : null}

        {/* Animation controls bar once 3D is active */}
        {active ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-3">
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
              {current.clips.map((c) => {
                const isClip = c.clip === activeClip;
                return (
                  <button
                    key={c.clip}
                    type="button"
                    onClick={() => {
                      setActiveClip(c.clip);
                      setPaused(false);
                    }}
                    className={`min-h-8 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isClip
                        ? "border-white bg-white text-black"
                        : "border-white/35 bg-black/60 text-white hover:border-white"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="pointer-events-auto min-h-8 rounded-full border border-white/35 bg-black/65 px-3 text-xs font-medium text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        ) : null}

        <p role="status" className="pointer-events-none absolute inset-x-0 top-0 p-4 text-center text-sm text-white/80">
          {active && !ready ? `Loading ${current.name} (${current.sizeLabel})…` : ""}
        </p>
      </div>

      <p className="text-sm text-[var(--muted)]">
        <strong className="font-medium text-[var(--foreground)]">{current.name}:</strong> {current.blurb}{" "}
        {active ? "Drag to orbit, scroll to zoom, or switch clips below." : "Click View in 3D to inspect and play animations."}
      </p>
    </div>
  );
}

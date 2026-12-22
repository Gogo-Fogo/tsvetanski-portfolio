"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";

const PUG_STAGE_COLOR = "#1a1a1a";
const POSTER = "/images/projects/cranky-squirrel-annihilator/pug-model-still.webp";

const loadCanvas = () => import("./cranky-pug-canvas");
const CrankyPugCanvas = dynamic(loadCanvas, { ssr: false });

export default function CrankyPugViewer() {
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const handleActivate = () => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setActive(true);
    // The button disappears once the 3D view opens, so keep keyboard focus on the stage instead of dropping it to the page.
    stage.current?.focus();
  };

  return (
    <div ref={stage} tabIndex={-1} className="relative aspect-square w-full outline-none" style={{ background: PUG_STAGE_COLOR }}>
      {active ? (
        <div className="absolute inset-0">
          <CrankyPugCanvas reducedMotion={reducedMotion} onReady={() => setReady(true)} />
        </div>
      ) : null}

      {!ready ? (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={POSTER}
            alt="Three-quarter view of the Cranky pug model"
            fill
            sizes="(min-width: 900px) 760px, 100vw"
            className="object-cover"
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
            className="min-h-11 rounded-full border border-white/40 bg-black/70 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View in 3D <span className="font-normal text-white/70">· 15 MB</span>
          </button>
        </div>
      ) : null}

      <p role="status" className="pointer-events-none absolute inset-x-0 top-0 p-4 text-center text-sm text-white/80">
        {active && !ready ? "Loading the 3D model…" : ""}
      </p>
    </div>
  );
}

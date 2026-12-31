"use client";

import { useCallback, useRef, useState } from "react";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";

/**
 * Redline-to-Reality Loupe (editorial plan §3.1).
 * A draggable vertical drafting ruler reveals the technical drawing beneath
 * the site photo plate. Until real matched pairs exist, both sides are
 * branded placeholder plates (no stock photos presented as our work).
 *
 * Desktop: pointer tracking. Mobile: drag anywhere on the stage — the page
 * scroll is never captured because dragging starts only on pointerdown and
 * the stage never prevents vertical panning.
 * Keyboard: role="slider" with arrow-key control. Reduced motion: no lerp.
 */

function DrawingPlate() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="450" fill="#faf7f0" />
      {/* gridlines */}
      {Array.from({ length: 16 }, (_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" stroke="#e5dfd0" strokeWidth="1" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="#e5dfd0" strokeWidth="1" />
      ))}
      {/* floor plan line-art */}
      <g stroke="#0d0d0d" strokeWidth="2" fill="none">
        <rect x="80" y="70" width="640" height="310" />
        <line x1="80" y1="225" x2="400" y2="225" />
        <line x1="400" y1="70" x2="400" y2="165" />
        <line x1="400" y1="165" x2="560" y2="165" />
        <line x1="560" y1="165" x2="560" y2="380" />
        <rect x="120" y="100" width="90" height="60" />
        <rect x="620" y="260" width="70" height="90" />
      </g>
      {/* dimension marks */}
      <g stroke="#c9a24b" strokeWidth="1.5" fill="none">
        <line x1="80" y1="410" x2="720" y2="410" />
        <line x1="80" y1="404" x2="80" y2="416" />
        <line x1="720" y1="404" x2="720" y2="416" />
      </g>
      <text x="400" y="435" textAnchor="middle" fill="#8a6d1f" fontSize="14" fontFamily="monospace">
        12 400
      </text>
      <text x="90" y="60" fill="#2b2b28" fontSize="13" fontFamily="monospace">
        PLAN — EXISTING
      </text>
    </svg>
  );
}

function PhotoPlate() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="450" fill="#f1ebdc" />
      {/* neutral finish plates — branded placeholder, not a project photo */}
      <rect x="60" y="60" width="300" height="220" fill="#e0d6bf" />
      <rect x="400" y="90" width="330" height="180" fill="#d4c7a8" />
      <rect x="90" y="310" width="240" height="80" fill="#c9b98f" />
      <rect x="380" y="300" width="350" height="90" fill="#e0d6bf" />
      <g stroke="#a8842f" strokeWidth="1" strokeDasharray="6 6" fill="none">
        <rect x="60" y="60" width="300" height="220" />
        <rect x="400" y="90" width="330" height="180" />
      </g>
      <text x="400" y="425" textAnchor="middle" fill="#8a6d1f" fontSize="14" fontFamily="monospace">
        SITE PHOTO — PLACEHOLDER UNTIL REAL PROJECT PHOTOGRAPHY
      </text>
    </svg>
  );
}

export interface LoupeLabels {
  drawingLabel: string;
  photoLabel: string;
  ariaLabel: string;
}

const DEFAULT_LABELS: LoupeLabels = {
  drawingLabel: "Technical drawing",
  photoLabel: "Site photo",
  ariaLabel: "Comparison stage — drag to reveal the technical drawing beneath the site photo",
};

export default function RedlineLoupe({ labels = DEFAULT_LABELS }: { labels?: LoupeLabels }) {
  const [pos, setPos] = useState(55);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  }, []);

  return (
    <div
      ref={stageRef}
      role="slider"
      tabIndex={0}
      aria-label={labels.ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden border border-rule-hairline"
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragging.current) updateFromClientX(event.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setPos((value) => Math.max(4, value - 4));
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setPos((value) => Math.min(96, value + 4));
        }
      }}
    >
      {/* Base layer — technical drawing */}
      <DrawingPlate />

      {/* Top layer — site photo plate, clipped from the divider */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <PhotoPlate />
      </div>

      {/* Divider + handle */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-0.5 bg-accent-primary"
        style={{ insetInlineStart: `${pos}%` }}
      >
        <span className="absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink-primary bg-surface-base" />
      </div>

      {/* Corner labels */}
      <TechnicalLabel className="absolute start-3 top-3 bg-surface-base/90 px-2 py-1 text-accent-primary">
        {labels.drawingLabel}
      </TechnicalLabel>
      <TechnicalLabel className="absolute end-3 top-3 bg-surface-base/90 px-2 py-1 text-ink-body">
        {labels.photoLabel}
      </TechnicalLabel>
    </div>
  );
}

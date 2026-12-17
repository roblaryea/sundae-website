"use client";

import { useEffect, useRef, useState } from "react";

type Swatch = { name: string; hex: string; role: string; dark?: boolean };

const WARM: Swatch[] = [
  { name: "Coral", hex: "#FF5C4D", role: "Primary accent" },
  { name: "Cherry", hex: "#E03E48", role: "The signal" },
  { name: "Rose", hex: "#F7A088", role: "Warm mid" },
  { name: "Caramel", hex: "#E9A24A", role: "Warm mid" },
  { name: "Amber", hex: "#F6C66B", role: "Warm light" },
  { name: "Clay", hex: "#B23A1E", role: "Deep base" },
  { name: "Burnt", hex: "#C2410C", role: "Gradient anchor" },
];

const NEUTRAL: Swatch[] = [
  { name: "Cream", hex: "#F6F1E8", role: "Warm relief" },
  { name: "Espresso", hex: "#171210", role: "Mark tile", dark: true },
  { name: "Canvas", hex: "#15110D", role: "Page ground", dark: true },
];

function readable(hex: string) {
  const [r, g, b] = [1, 3, 5].map(offset => {
    const byte = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return byte <= 0.04045 ? byte / 12.92 : ((byte + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#FFFFFF";
}

function SwatchTile({ s }: { s: Swatch }) {
  const [status, setStatus] = useState("Copy");
  const timer = useRef<number | undefined>(undefined);
  const ink = readable(s.hex);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(s.hex);
      setStatus("Copied");
    } catch {
      setStatus("Select code");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("Copy"), 2200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${s.name} ${s.hex}`}
      className="group relative flex min-h-36 w-full flex-col justify-end overflow-hidden rounded-2xl border border-[var(--border-default)] px-3 pb-4 pt-12 text-start motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
      style={{ backgroundColor: s.hex }}
    >
      <span
        className="absolute end-3 top-3 text-xs font-semibold"
        style={{ color: ink }} aria-live="polite"
      >
        {status}
      </span>
      <span className="font-display text-lg leading-none" style={{ color: ink }}>
        {s.name}
      </span>
      <span
        className="mt-1 select-all font-mono text-sm uppercase tracking-wide"
        style={{ color: ink }}
      >
        {s.hex}
      </span>
      <span className="mt-0.5 text-xs" style={{ color: ink }}>
        {s.role}
      </span>
    </button>
  );
}

export function ColorSwatches() {
  return (
    <div className="space-y-10">
      {/* The mark gradient - the brand's signature */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="eyebrow">Signature gradient</span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            cream → clay, top to bottom
          </span>
        </div>
        <div
          className="h-16 w-full rounded-2xl border border-[var(--border-default)]"
          style={{
            background:
              "linear-gradient(180deg,#F6F1E8 0%,#F6C66B 15%,#E9A24A 33%,#F7A088 52%,#FF5C4D 68%,#E03E48 84%,#B23A1E 100%)",
          }}
        />
      </div>

      <div>
        <span className="eyebrow mb-3 block">Warm signature</span>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {WARM.map((s) => (
            <SwatchTile key={s.hex} s={s} />
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow mb-3 block">Neutrals</span>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {NEUTRAL.map((s) => (
            <SwatchTile key={s.hex} s={s} />
          ))}
        </div>
      </div>

      <p className="text-sm text-[var(--text-muted)]">
        Select a swatch to copy its hex code. Coral{" "}
        <span className="font-mono text-[var(--text-supporting)]">#FF5C4D</span> is
        the primary accent; the cherry is always the signal.
      </p>
    </div>
  );
}

export default ColorSwatches;

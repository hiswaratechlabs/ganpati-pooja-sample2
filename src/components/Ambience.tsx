import { useMemo } from "react";

/** Falling marigold petals + rising golden embers for a festive atmosphere. */
export default function Ambience() {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        dur: 9 + Math.random() * 10,
        size: 10 + Math.random() * 16,
        hue: Math.random() > 0.5 ? "#ff9a2e" : "#ffd24a",
      })),
    []
  );

  const embers = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        dur: 6 + Math.random() * 8,
        size: 2 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={`p-${p.id}`}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.7,
            background: `radial-gradient(circle at 30% 30%, ${p.hue}, rgba(200,60,10,0.6))`,
            borderRadius: "60% 60% 60% 0",
            filter: "drop-shadow(0 0 4px rgba(255,150,40,0.5))",
            animation: `petal-fall ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
      {embers.map((e) => (
        <div
          key={`e-${e.id}`}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            background: "rgba(255,210,120,0.95)",
            boxShadow: "0 0 8px 2px rgba(255,180,60,0.7)",
            animation: `rise ${e.dur}s ease-in ${e.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

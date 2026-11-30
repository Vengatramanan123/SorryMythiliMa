import { memo, useMemo } from "react";

const GLYPHS = ["❤", "💗", "🌸", "✨", "💕", "🌹"];

function Background() {
  const items = useMemo(
    () =>
      Array.from({ length: window.innerWidth < 640 ? 12 : 22 }, (_, i) => ({
        id: i,
        glyph: GLYPHS[i % GLYPHS.length],
        left: Math.random() * 100,
        size: 14 + Math.random() * 22,
        dur: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
        sway: 20 + Math.random() * 40,
      })),
    []
  );
  return (
    <div className="bg" aria-hidden="true">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      {items.map((p) => (
        <span
          key={p.id}
          className="floater"
          style={{
            left: `${p.left}%`,
            fontSize: p.size,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            "--sway": `${p.sway}px`,
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
}
export default memo(Background);

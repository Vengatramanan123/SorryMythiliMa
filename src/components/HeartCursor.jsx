import { useEffect } from "react";

// Heart trail for mouse, little heart bursts on tap for touch screens.
export default function HeartCursor() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const spawn = (x, y, glyph = "\u{1F497}") => {
      const s = document.createElement("span");
      s.className = "trail-heart";
      s.textContent = glyph;
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.addEventListener("animationend", () => s.remove());
      document.body.appendChild(s);
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      spawn(e.clientX, e.clientY);
    };
    const onDown = (e) => {
      if (e.pointerType === "mouse") return;
      [-18, 0, 18].forEach((dx, i) => spawn(e.clientX + dx, e.clientY - i * 6, i === 1 ? "\u2764\uFE0F" : "\u{1F497}"));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);
  return null;
}

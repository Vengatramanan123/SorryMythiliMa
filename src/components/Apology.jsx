import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "Aiyooo Mythili, please! 🥺",
  "Are you really going to say NO? 😭",
  "Give your husband one chance! ❤️",
  "Wrong button, wifey! 😂",
  "Even this button is scared of you! 🤣",
  "My heart is waiting for your YES! 💕",
  "Please don't break my heart, Mythili! 🥹",
  "Try again, my love! 😜",
  "I promise I'll be a good boy! 😂",
  "That NO button has a mind of its own! ❤️",
];

const PAD = 12;
const overlaps = (a, b, gap) =>
  a.left < b.right + gap && a.right > b.left - gap && a.top < b.bottom + gap && a.bottom > b.top - gap;

export default function Apology({ onYes }) {
  const yesRef = useRef(null);
  const noRef = useRef(null);
  const slotRef = useRef(null);
  const pos = useRef(null);
  const lastMove = useRef(0);
  const lastMsg = useRef(-1);
  const [xy, setXy] = useState(null);
  const [floats, setFloats] = useState([]);

  const viewport = () => {
    const vv = window.visualViewport;
    return { w: vv?.width || window.innerWidth, h: vv?.height || window.innerHeight };
  };

  const place = useCallback((p) => {
    pos.current = p;
    setXy(p);
  }, []);

  // Start the NO button exactly where its layout slot is.
  useLayoutEffect(() => {
    const r = slotRef.current.getBoundingClientRect();
    place({ x: r.left, y: r.top, moved: false });
  }, [place]);

  // Keep it inside the viewport on resize / rotation / mobile URL bar changes.
  useEffect(() => {
    const onResize = () => {
      const p = pos.current;
      if (!p) return;
      if (!p.moved) {
        const r = slotRef.current.getBoundingClientRect();
        return place({ x: r.left, y: r.top, moved: false });
      }
      const { w, h } = viewport();
      const b = noRef.current;
      place({
        x: Math.min(Math.max(PAD, p.x), w - b.offsetWidth - PAD),
        y: Math.min(Math.max(PAD, p.y), h - b.offsetHeight - PAD),
        moved: true,
      });
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, { passive: true });
    window.visualViewport?.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
    };
  }, [place]);

  const dodge = useCallback(
    (e) => {
      e?.preventDefault?.();
      const now = performance.now();
      if (now - lastMove.current < 150) return;
      lastMove.current = now;

      const { w, h } = viewport();
      const b = noRef.current;
      const bw = b.offsetWidth;
      const bh = b.offsetHeight;
      const yes = yesRef.current.getBoundingClientRect();
      const music = document.querySelector(".music")?.getBoundingClientRect() || { left: -999, right: -999, top: -999, bottom: -999 };
      const cur = pos.current;
      const maxX = Math.max(PAD, w - bw - PAD);
      const maxY = Math.max(PAD, h - bh - PAD);

      let next = null;
      for (let i = 0; i < 40 && !next; i++) {
        const x = PAD + Math.random() * (maxX - PAD);
        const y = PAD + Math.random() * (maxY - PAD);
        const box = { left: x, top: y, right: x + bw, bottom: y + bh };
        const far = Math.hypot(x - cur.x, y - cur.y) > Math.min(w, h) * 0.3;
        if (far && !overlaps(box, yes, 24) && !overlaps(box, music, 12)) next = { x, y };
      }
      if (!next) {
        // Fallback: the corner farthest from the YES button.
        const cx = yes.left + yes.width / 2 < w / 2 ? maxX : PAD;
        const cy = yes.top + yes.height / 2 < h / 2 ? maxY : PAD;
        next = { x: cx, y: cy };
      }
      place({ ...next, moved: true });

      let i;
      do i = Math.floor(Math.random() * MESSAGES.length);
      while (i === lastMsg.current);
      lastMsg.current = i;
      const id = now;
      const left = Math.min(Math.max(next.x + bw / 2, 110), w - 110);
      const top = next.y < 80 ? next.y + bh + 14 : next.y - 14;
      setFloats((f) => [...f, { id, text: MESSAGES[i], left, top }]);
      setTimeout(() => setFloats((f) => f.filter((m) => m.id !== id)), 2200);
    },
    [place]
  );

  return (
    <motion.section
      className="card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      onAnimationComplete={() => {
        // The card slides in, so re-sync the NO button once it has settled.
        if (slotRef.current && pos.current && !pos.current.moved) {
          const r = slotRef.current.getBoundingClientRect();
          place({ x: r.left, y: r.top, moved: false });
        }
      }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="title">My Dear Mythili 🥺</h2>
      <p className="body">
        I know I made a mistake, and I am truly sorry. I may not always be perfect, but one thing I never want to do is
        lose your smile.
      </p>
      <p className="ask">Can you forgive your idiot husband? 🥹❤️</p>

      <div className="choices">
        <button ref={yesRef} className="btn btn-yes beat" onClick={onYes}>
          YES ❤️
        </button>
        <span ref={slotRef} className="no-slot" aria-hidden="true" />
      </div>

      {xy && (
        <motion.button
          ref={noRef}
          className="btn btn-no"
          style={{ position: "fixed", left: 0, top: 0, touchAction: "none", zIndex: 30 }}
          initial={false}
          animate={{ x: xy.x, y: xy.y }}
          transition={{ type: "spring", stiffness: 520, damping: 22, mass: 0.7 }}
          onPointerEnter={dodge}
          onPointerDown={dodge}
          onMouseDown={dodge}
          onFocus={(e) => {
            dodge(e);
            e.currentTarget.blur();
          }}
          onClick={dodge}
          onContextMenu={(e) => e.preventDefault()}
        >
          NO 😤
        </motion.button>
      )}

      <AnimatePresence>
        {floats.map((m) => (
          <motion.div
            key={m.id}
            className="float-msg"
            style={{ left: m.left, top: m.top }}
            initial={{ opacity: 0, y: 10, scale: 0.6, x: "-50%" }}
            animate={{ opacity: [0, 1, 1, 0], y: [10, -14, -8, -46], scale: [0.6, 1.12, 1, 1] }}
            transition={{ duration: 2, times: [0, 0.2, 0.7, 1], ease: "easeOut" }}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.section>
  );
}

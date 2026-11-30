import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Bear from "./Bear.jsx";

const LETTER = `My dearest Mythili,

I know I made a mistake, and I am genuinely sorry.

I don't want to win every argument. I just want to keep winning your smile.

You are my happiness, my favourite person, and the most precious part of my life.

Thank you for giving me another chance.

I promise to love you, respect you, make you laugh, and annoy you forever! 😂❤️

I LOVE YOU SO MUCH, MYTHILI! ❤️`;

const COLORS = ["#ff6fa5", "#ffb3d1", "#c8a2f5", "#ffd6e8", "#ff4f86", "#ffffff"];

function useTypewriter(text, start, instant) {
  const [n, setN] = useState(0);
  const chars = useMemo(() => Array.from(text), [text]);
  useEffect(() => {
    if (instant) return setN(chars.length);
    if (!start) return;
    const t = setInterval(() => setN((v) => (v >= chars.length ? v : v + 1)), 38);
    return () => clearInterval(t);
  }, [chars, start, instant]);
  return { shown: chars.slice(0, n).join(""), done: n >= chars.length };
}

function Burst() {
  const small = window.innerWidth < 640;
  const N = small ? 16 : 26;
  const hearts = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2;
        const d = (120 + Math.random() * 220) * (small ? 0.6 : 1);
        return { i, dx: Math.cos(a) * d, dy: Math.sin(a) * d, s: 18 + Math.random() * 20 };
      }),
    []
  );
  const confetti = useMemo(
    () =>
      Array.from({ length: small ? 34 : 60 }, (_, i) => ({
        i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        dur: 4 + Math.random() * 4,
        w: 6 + Math.random() * 6,
        c: COLORS[i % COLORS.length],
        petal: i % 4 === 0,
      })),
    []
  );
  return (
    <div className="burst" aria-hidden="true">
      {confetti.map((p) => (
        <span
          key={p.i}
          className={p.petal ? "confetti petal" : "confetti"}
          style={{ left: `${p.left}%`, width: p.w, height: p.petal ? p.w * 1.4 : p.w * 0.6, background: p.c, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
        />
      ))}
      {hearts.map((h) => (
        <span key={h.i} className="pop-heart" style={{ fontSize: h.s, "--dx": `${h.dx}px`, "--dy": `${h.dy}px` }}>
          {h.i % 2 ? "💖" : "❤️"}
        </span>
      ))}
    </div>
  );
}

function BigHeart() {
  return (
    <svg className="big-heart" viewBox="0 0 100 90" width="130" height="117" aria-hidden="true">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8fb8" />
          <stop offset="1" stopColor="#ff3d7f" />
        </linearGradient>
      </defs>
      <path d="M50 85C14 58 4 36 14 20 22 8 40 8 50 24 60 8 78 8 86 20 96 36 86 58 50 85z" fill="url(#hg)" />
      <path d="M26 24c4-6 12-7 17-2" stroke="#fff" strokeOpacity=".6" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function HugPair() {
  return (
    <div className="hug-pair" aria-hidden="true">
      <motion.span initial={{ x: -140, rotate: -25, opacity: 0 }} animate={{ x: 12, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 70, damping: 11 }}>
        💗
      </motion.span>
      <motion.span initial={{ x: 140, rotate: 25, opacity: 0 }} animate={{ x: -12, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 70, damping: 11 }}>
        💖
      </motion.span>
    </div>
  );
}

export default function Celebration() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [hugged, setHugged] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(t);
  }, []);
  const { shown, done } = useTypewriter(LETTER, ready, reduced);
  const endRef = useRef(null);
  const userScrolled = useRef(false);

  // Keep the typing visible on phones until the person scrolls themselves.
  useEffect(() => {
    const stop = () => (userScrolled.current = true);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, []);
  useEffect(() => {
    if (reduced || userScrolled.current || shown.length % 25 !== 0) return;
    endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [shown, reduced]);
  useEffect(() => {
    if (!reduced && (done || hugged)) endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [done, hugged, reduced]);

  return (
    <motion.section className="celebrate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      {!reduced && <Burst />}
      <BigHeart />
      <motion.h2 className="title big" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 10, delay: 0.2 }}>
        YAAAAAAAAAY!!! 🥹❤️
      </motion.h2>
      <p className="lead strong">MYTHILI FORGAVE ME!!!</p>
      <Bear size={120} />

      <article className="card letter" aria-live="polite">
        <p className="typed" aria-label={LETTER}>
          {shown}
          {!done && <span className="caret" />}
        </p>
        {done && (
          <motion.p className="sign" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            Forever yours,
            <br />
            Your Idiot Husband 😘
          </motion.p>
        )}
      </article>

      {done && (
        <motion.div className="hug-zone" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {!hugged ? (
            <button className="btn btn-yes beat big-btn" onClick={() => setHugged(true)}>
              Send Your Husband a Hug 🤗
            </button>
          ) : (
            <AnimatePresence>
              <motion.div key="hug" className="card hug-card" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                <HugPair />
                <p className="lead strong">Virtual hug sent successfully! 🤗❤️</p>
                <p className="body">Now come here and give me a real one! 😘</p>
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>
      )}
      <div ref={endRef} className="end-anchor" />
    </motion.section>
  );
}

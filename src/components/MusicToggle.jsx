import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

// Soft generated lullaby (no audio file needed). Starts only on click.
const NOTES = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 349.23, 440.0, 523.25, 440.0, 349.23];

export default function MusicToggle() {
  const [on, setOn] = useState(false);
  const ctx = useRef(null);
  const timer = useRef(null);
  const step = useRef(0);

  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
  };

  const tone = () => {
    const c = ctx.current;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = NOTES[step.current++ % NOTES.length];
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.06, c.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 1.4);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 1.5);
  };

  const toggle = async () => {
    if (on) {
      stop();
      setOn(false);
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx.current ||= new AC();
    await ctx.current.resume();
    tone();
    timer.current = setInterval(tone, 650);
    setOn(true);
  };

  useEffect(
    () => () => {
      stop();
      ctx.current?.close();
    },
    []
  );

  return (
    <button className="music" onClick={toggle} aria-pressed={on} aria-label={on ? "Turn music off" : "Turn music on"}>
      {on ? <Music size={20} /> : <VolumeX size={20} />}
    </button>
  );
}

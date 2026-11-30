import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Background from "./components/Background.jsx";
import Welcome from "./components/Welcome.jsx";
import Apology from "./components/Apology.jsx";
import Celebration from "./components/Celebration.jsx";
import MusicToggle from "./components/MusicToggle.jsx";
import HeartCursor from "./components/HeartCursor.jsx";

export default function App() {
  const [stage, setStage] = useState("welcome");
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <HeartCursor />
      <MusicToggle />
      <main className="stage">
        <AnimatePresence mode="wait">
          {stage === "welcome" && <Welcome key="w" onOpen={() => setStage("apology")} />}
          {stage === "apology" && <Apology key="a" onYes={() => setStage("celebrate")} />}
          {stage === "celebrate" && <Celebration key="c" />}
        </AnimatePresence>
      </main>
      <footer className="footer">Made with ❤️ for Mythili</footer>
    </MotionConfig>
  );
}

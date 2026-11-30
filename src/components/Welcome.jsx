import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Bear from "./Bear.jsx";

export default function Welcome({ onOpen }) {
  return (
    <motion.section
      className="card"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        <Bear />
      </motion.div>
      <h1 className="title">Hey Mythili... ❤️</h1>
      <p className="lead">I have something important to tell you...</p>
      <button className="btn btn-yes" onClick={onOpen}>
        Open My Heart <Heart size={20} fill="currentColor" />
      </button>
    </motion.section>
  );
}

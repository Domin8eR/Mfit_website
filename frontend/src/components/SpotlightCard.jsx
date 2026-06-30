import { useRef, useCallback } from "react";
import { motion } from "framer-motion";

export default function SpotlightCard({ children, className = "", ...motionProps }) {
  const ref = useRef(null);

  const handleMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <motion.div ref={ref} onMouseMove={handleMove} className={`spotlight ${className}`} {...motionProps}>
      {children}
    </motion.div>
  );
}

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

function parseStatValue(raw) {
  const match = raw.match(/^([\d,]+(?:\.\d+)?)/);
  const numStr = match ? match[1] : "0";
  const suffix = raw.slice(numStr.length);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const useComma = numStr.includes(",");
  const number = parseFloat(numStr.replace(/,/g, ""));
  return { number, suffix, decimals, useComma };
}

function formatStatNumber(n, decimals, useComma) {
  const fixed = n.toFixed(decimals);
  if (!useComma) return fixed;
  const [intPart, decPart] = fixed.split(".");
  const withCommas = Number(intPart).toLocaleString("en-US");
  return decPart !== undefined ? `${withCommas}.${decPart}` : withCommas;
}

export default function CountUp({ value, duration = 1.8, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { number, suffix, decimals, useComma } = parseStatValue(value);
  const [display, setDisplay] = useState(formatStatNumber(0, decimals, useComma));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, number, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(formatStatNumber(latest, decimals, useComma)),
    });
    return () => controls.stop();
  }, [isInView, number, duration, decimals, useComma]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

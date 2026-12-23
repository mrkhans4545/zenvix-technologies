import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
export default function AnimatedStat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return;
    const animation = animate(0, value, {
      duration: 0.75,
      ease: "easeOut",
      onUpdate: (n) => setDisplay(Math.round(n)),
    });
    return () => animation.stop();
  }, [visible, reduced, value]);
  return (
    <div ref={ref}>
      <strong aria-label={String(value)}>{display}</strong>
      <span>{label}</span>
    </div>
  );
}

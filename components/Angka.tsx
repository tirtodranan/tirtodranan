"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export default function Angka({ nilai }: { nilai: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const terlihat = useInView(ref, { once: true });
  const diam = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!terlihat || !nilai) return;
    const c = animate(0, nilai, { duration: diam ? 0 : 1.6, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [terlihat, nilai, diam]);
  return <span ref={ref}>{nilai ? n : "[isi]"}</span>;
}

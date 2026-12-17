"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Tombol({ href, children, denyut = false, kaca = false }: { href: string; children: React.ReactNode; denyut?: boolean; kaca?: boolean }) {
  const [riak, setRiak] = useState<{ id: number; x: number; y: number }[]>([]);
  return (
    <motion.span className="inline-block" whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scaleX: 1.08, scaleY: 0.9 }}
      animate={denyut ? { boxShadow: ["0 0 0 0 #d9ab4eaa", "0 0 0 14px #d9ab4e00"] } : undefined}
      transition={{ boxShadow: { repeat: Infinity, duration: 1.8 } }} style={{ borderRadius: 999 }}>
      <Link href={href}
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setRiak((a) => [...a, { id: Date.now(), x: e.clientX - r.left, y: e.clientY - r.top }]);
        }}
        className={`group relative flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 font-bold text-white ${denyut ? "bg-linear-to-r from-[#0f766e] to-[#a87a22]" : kaca ? "border border-white/40 bg-white/15" : "bg-[#14294f]"}`}>
        {children}
        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        {riak.map((r) => (
          <motion.span key={r.id} aria-hidden className="pointer-events-none absolute size-10 rounded-full bg-white"
            style={{ left: r.x - 20, top: r.y - 20 }} initial={{ scale: 0, opacity: 0.7 }} animate={{ scale: 6, opacity: 0 }}
            onAnimationComplete={() => setRiak((a) => a.filter((i) => i.id !== r.id))} />
        ))}
      </Link>
    </motion.span>
  );
}

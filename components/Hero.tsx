"use client";
import { motion } from "framer-motion";
import Tombol from "./Tombol";
import { sekolah } from "@/data/sekolah";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#12294d] px-4 pb-28 pt-32 text-white sm:pb-40 sm:pt-40">
      {/* Foto hero: public/foto-sekolah.jpg (dapat diganti lewat /admin) */}
      <motion.div aria-hidden className="absolute inset-0 bg-cover bg-[72%_center]"
        style={{ backgroundImage: `url(${sekolah.fotoSekolah})` }}
        initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: "easeOut" }} />
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-[#0e2140] via-[#123b5c]/88 to-[#0e6b5e]/25" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#0e2140]/55 via-transparent to-[#0e2140]/25" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur">
            <span className="size-2 rounded-full bg-emerald-300" /> PPDB 2027/2028 · {sekolah.kabupaten}
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {sekolah.judulHero}
          </h1>
          <p className="my-6 max-w-xl text-lg text-white/90">{sekolah.deskripsiHero}</p>
          <div className="flex flex-wrap gap-4">
            <Tombol href="/ppdb" denyut>Daftar PPDB 2027</Tombol>
            <Tombol href="/profil" kaca>Jelajahi Profil</Tombol>
          </div>
        </motion.div>
      </div>
      <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full">
        <path d="M0 42Q520 150 1440 2" fill="none" stroke="#d9ab4e" strokeWidth="7" />
        <path d="M0 52Q520 160 1440 12V120H0z" className="fill-krem dark:fill-malam" />
      </svg>
    </section>
  );
}

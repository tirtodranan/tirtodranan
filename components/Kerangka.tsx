"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { menu, menuUtama, sekolah } from "@/data/sekolah";

export function Gerak({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Header() {
  const [buka, setBuka] = useState(false);
  const path = usePathname();
  const diBeranda = path === "/";
  const tema = () => {
    const gelap = document.documentElement.classList.toggle("dark");
    try { localStorage.tema = gelap ? "gelap" : "terang"; } catch {}
  };
  return (
    <header className={`inset-x-0 top-0 z-30 text-white ${diBeranda ? "absolute" : "relative bg-[#12294d] pb-4"}`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-white/85">
        <span>NPSN <b className="text-white">{sekolah.npsn}</b> · {sekolah.daerah}</span>
        <span className="hidden sm:inline">WhatsApp <b className="text-white">{sekolah.telepon}</b> · {sekolah.jamLayanan}</span>
      </div>
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/25 bg-[#12294d]/55 p-3 shadow-lg backdrop-blur-md">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5 xl:flex-none" aria-label={`${sekolah.nama} — Beranda`}>
            <span aria-hidden className="size-11 shrink-0 rounded-full bg-white bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${sekolah.logo})` }} />
            <span className="text-sm font-extrabold uppercase leading-tight tracking-wide sm:text-base">
              {sekolah.nama}
              <span className="block text-[10px] font-semibold normal-case tracking-widest opacity-85 sm:text-xs">{sekolah.kabupaten}</span>
            </span>
          </Link>
          <button onClick={tema} aria-label="Ganti mode terang atau gelap" className="rounded-lg p-2 hover:bg-white/15">🌓</button>
          <button onClick={() => setBuka(!buka)} aria-expanded={buka} aria-label="Buka menu"
            className="rounded-xl bg-white/20 px-3 py-2 text-sm font-bold xl:hidden">☰ Menu</button>
          <nav aria-label="Menu utama" className={`${buka ? "flex" : "hidden"} w-full flex-col xl:flex xl:w-auto xl:flex-row xl:items-center`}>
            {([["", "Beranda"], ...menuUtama] as const).map(([href, nama]) => (
              <Link key={href} href={`/${href}`} onClick={() => setBuka(false)}
                aria-current={path === `/${href}` ? "page" : undefined}
                className={`border-b-[3px] px-3 py-2 text-sm font-semibold hover:border-white/60 ${path === `/${href}` ? "border-white" : "border-transparent"}`}>
                {nama}
              </Link>
            ))}
            <span className="hidden items-center gap-2 xl:flex xl:pl-2">
              <Link href="/admin" className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white/15">🔐 Login Admin</Link>
              <Link href="/ppdb" className="relative inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-400/20 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-emerald-400/35">
                PPDB Online 2027
                <span className="absolute -right-1 -top-2 rounded-full bg-emerald-400 px-1.5 py-px text-[9px] font-extrabold text-emerald-950">LIVE</span>
              </Link>
            </span>
            <span className="flex flex-wrap gap-1 pt-2 xl:hidden">
              {menu.filter(([h]) => !menuUtama.some(([u]) => u === h)).map(([href, nama]) => (
                <Link key={href} href={`/${href}`} onClick={() => setBuka(false)}
                  className="rounded-lg bg-white/15 px-3 py-2 text-sm font-semibold">{nama}</Link>
              ))}
              <Link href="/admin" onClick={() => setBuka(false)} className="rounded-lg bg-white/15 px-3 py-2 text-sm font-semibold">Login admin</Link>
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-[#12294d] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 font-extrabold uppercase">
            <span aria-hidden className="size-10 rounded-full bg-white bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${sekolah.logo})` }} />
            {sekolah.nama}
          </p>
          <p className="mt-4 text-white/85">{sekolah.judulHero}.</p>
          <p className="mt-2 text-white/85">📍 {sekolah.alamat}, {sekolah.daerah}</p>
        </div>
        <nav aria-label="Menu bawah">
          <h2 className="mb-3 text-base font-bold uppercase tracking-wider text-[#d9ab4e]">Jelajahi</h2>
          <ul className="space-y-1.5 text-white/90">
            {menu.map(([href, nama]) => (
              <li key={href}><Link className="hover:underline" href={`/${href}`}>{nama}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base font-bold uppercase tracking-wider text-[#d9ab4e]">Hubungi Kami</h2>
          <p className="text-white/90">💬 WhatsApp: {sekolah.telepon}</p>
          <p className="text-white/90">✉️ Email: {sekolah.email}</p>
          <p className="text-white/90">🕐 Jam layanan: {sekolah.jamLayanan}</p>
          <p className="mt-3"><Link href="/kontak" className="font-bold underline">Formulir kontak →</Link></p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm text-white/75">
          <span>© {new Date().getFullYear()} {sekolah.nama}. Hak cipta dilindungi.</span>
          <Link href="/admin" className="hover:underline">Login admin</Link>
        </div>
      </div>
    </footer>
  );
}

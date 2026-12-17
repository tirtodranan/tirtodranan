"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Tombol from "@/components/Tombol";
import { sekolah, kartu, agenda, akses } from "@/data/sekolah";

const muncul = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
};

export default function Beranda() {
  return (
    <>
      <Hero />
      <div className="relative mx-auto -mt-14 max-w-6xl px-4 sm:-mt-20">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Sekolah dalam angka">
          {kartu.map((k, i) => (
            <motion.li key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.45 }} whileHover={{ y: -6 }}
              className={`flex min-w-0 items-center gap-3 rounded-2xl border bg-white/85 p-4 shadow-lg backdrop-blur last:col-span-2 dark:bg-white/10 lg:last:col-span-1 ${i === 0 ? "border-2 border-matahari" : "border-white/60"}`}>
              <span aria-hidden className="text-3xl">{k.ikon}</span>
              <span><b className="block text-xl leading-tight">{k.nilai}</b><span className="text-sm opacity-80">{k.label}</span></span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <motion.section {...muncul} className="lempung lg:col-span-2" aria-labelledby="judul-agenda">
            <h2 id="judul-agenda" className="mb-4 text-xl">Agenda &amp; Berita Terkini</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {agenda.map((a, n) => (
                <Link key={n} href="/berita" className="group relative h-44 overflow-hidden rounded-xl text-white">
                  <span aria-hidden className="absolute inset-0 bg-linear-to-br from-[#14806f] to-[#12294d] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={a.foto ? { backgroundImage: `url(${a.foto})` } : undefined} />
                  <span className="absolute left-3 top-3 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold backdrop-blur">{a.kategori}</span>
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-3 pt-8">
                    <span className="block text-xs opacity-85">{a.tanggal}</span>
                    <b className="leading-snug">{a.judul}</b>
                  </span>
                </Link>
              ))}
            </div>
          </motion.section>

          <motion.section {...muncul} className="lempung" aria-labelledby="judul-akses">
            <h2 id="judul-akses" className="mb-4 text-xl">Pintu Akses Cepat</h2>
            <div className="grid grid-cols-2 gap-3">
              {akses.map(([nama, href]) => (
                <motion.div key={href} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link href={href} className="block h-full rounded-xl border border-daun/30 p-3 text-sm font-semibold transition hover:bg-daun/10">{nama}</Link>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section {...muncul} className="lempung lg:col-span-3" aria-labelledby="judul-sambutan">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {sekolah.fotoKepala ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={sekolah.fotoKepala} alt={`Foto ${sekolah.kepala}`} className="size-36 shrink-0 rounded-3xl object-cover shadow" />
              ) : (
                <div aria-hidden className="grid size-36 shrink-0 place-items-center rounded-3xl border-2 border-dashed border-daun/40 bg-daun/5 p-3 text-center text-xs font-bold opacity-70">
                  [Foto kepala sekolah]
                </div>
              )}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-daun">Sambutan</p>
                <h2 id="judul-sambutan" className="mt-1 text-2xl">Sambutan Kepala Sekolah</h2>
                <p className="my-3 whitespace-pre-line">{sekolah.sambutan}</p>
                <b>{sekolah.kepala}</b>
                <span className="block text-sm opacity-75">Kepala {sekolah.nama}</span>
              </div>
            </div>
          </motion.section>

          <motion.section {...muncul} className="overflow-hidden rounded-3xl bg-linear-to-r from-[#12294d] to-[#0e6b5e] p-8 text-center text-white shadow-xl lg:col-span-3">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Siap Bergabung Tahun Ajaran 2027/2028?</h2>
            <p className="mx-auto my-3 max-w-xl text-white/90">
              Lihat alur, syarat, dan jadwal PPDB. Bila masih bingung, tanya kami lewat WhatsApp — kami bantu dengan senang hati.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <Tombol href="/ppdb" denyut>Info PPDB 2027</Tombol>
              <Tombol href="/kontak" kaca>Hubungi Sekolah</Tombol>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
}

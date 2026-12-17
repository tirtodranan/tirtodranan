"use client";
// Tampilan mengikuti file HTML yang dikirim pengguna; seluruh isi dari data/konten.json (diubah lewat /admin).
import { useEffect, useState } from "react";
import { sekolah as k } from "@/data/sekolah";

const MENU = [["Beranda", "#beranda"], ["Profil", "#profil"], ["Akademik", "#akademik"], ["Kegiatan", "#prestasi"], ["Prestasi", "#prestasi"], ["Berita", "#berita"], ["Kontak", "#kontak"]] as const;
const MENU_HP = [["Beranda", "#beranda"], ["Profil Sekolah", "#profil"], ["Akademik", "#akademik"], ["Kegiatan Belajar", "#prestasi"], ["Prestasi & Ekstra", "#prestasi"], ["Berita & Pengumuman", "#berita"], ["Kontak", "#kontak"]] as const;
const IKON_KEUNGGULAN = [
  ["fa-book-open-reader", "bg-teal-50/70 border-teal-100", "bg-teal-100 text-teal-600"],
  ["fa-laptop-code", "bg-blue-50/70 border-blue-100", "bg-blue-100 text-blue-600"],
  ["fa-heart", "bg-amber-50/70 border-amber-100", "bg-amber-100 text-amber-600"],
  ["fa-trophy", "bg-purple-50/70 border-purple-100", "bg-purple-100 text-purple-600"],
] as const;
const IKON_PRESTASI = [
  ["fa-award", "bg-amber-50 hover:bg-amber-100/70 border-amber-100", "bg-amber-200 text-amber-700"],
  ["fa-campground", "bg-emerald-50 hover:bg-emerald-100/70 border-emerald-100", "bg-emerald-200 text-emerald-700"],
  ["fa-futbol", "bg-blue-50 hover:bg-blue-100/70 border-blue-100", "bg-blue-200 text-blue-700"],
] as const;
const WARNA_KATEGORI = ["bg-primary", "bg-amber-500", "bg-emerald-500"];

export default function Beranda() {
  const [menuHp, setMenuHp] = useState(false);
  const [modalPPDB, setModalPPDB] = useState(false);
  const [tab, setTab] = useState<"visi" | "misi" | "tujuan">("visi");

  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/aos@next/dist/aos.js";
    s.onload = () => (window as unknown as { AOS?: { init: (o: object) => void } }).AOS?.init({ duration: 800, once: true });
    document.body.appendChild(s);
  }, []);

  const kirimWA = (e: React.FormEvent<HTMLFormElement>, judul: string) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const baris = [...(f as unknown as { entries(): Iterable<[string, FormDataEntryValue]> }).entries()].filter(([, v]) => String(v).trim()).map(([n, v]) => `${n}: ${v}`);
    const nomor = k.kontak.whatsapp.replace(/\D/g, "");
    window.open(`https://wa.me/${nomor}?text=${encodeURIComponent([judul, ...baris].join("\n"))}`, "_blank");
    setModalPPDB(false);
  };

  return (
    <>
      <div className="bg-gradient-to-r from-secondary to-primary text-white text-xs md:text-sm py-2 px-4 text-center font-medium relative z-50">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="inline-block w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
          <i className="fa-solid fa-star text-yellow-300"></i>
          <span>{k.pengumuman}</span>
          <a href="#ppdb" className="underline hover:text-yellow-200 ml-2 font-bold transition">Daftar Sekarang →</a>
        </span>
      </div>

      <header className="sticky top-0 z-40 glass-nav shadow-sm border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-white rounded-full flex items-center justify-center p-1 shadow-md border border-slate-200 transition-transform group-hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k.logo} alt="Tut Wuri Handayani" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <h1 className="text-secondary font-bold text-sm sm:text-base md:text-lg leading-tight tracking-wide group-hover:text-primary transition-colors">{k.nama}</h1>
              <p className="text-slate-500 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">{k.daerah}</p>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-6">
            {MENU.map(([t, href]) => (
              <a key={t} href={href} className="text-secondary hover:text-primary font-semibold text-sm transition-colors relative after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-full after:h-0.5 after:bg-primary after:transform after:scale-x-0 hover:after:scale-x-100 after:transition-transform">{t}</a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a href="#virtual-tour" className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2">
              <i className="fa-solid fa-vr-cardboard"></i> Tour 360°
            </a>
            <button onClick={() => setModalPPDB(true)} className="bg-gradient-to-r from-primary to-emerald-500 hover:from-emerald-500 hover:to-primary text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 animate-pulse-glow">
              <span className="w-2 h-2 rounded-full bg-yellow-300 animate-ping"></span>
              PPDB 2027
            </button>
            <a href="/admin" className="text-secondary hover:text-primary font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5">
              <i className="fa-solid fa-lock"></i> Login Admin
            </a>
          </div>
          <button onClick={() => setMenuHp(!menuHp)} className="lg:hidden p-2 text-secondary hover:text-primary focus:outline-none" aria-label="Menu">
            <span aria-hidden className="text-2xl leading-none">{menuHp ? "✕" : "☰"}</span>
          </button>
        </div>
        {menuHp && (
          <div className="lg:hidden bg-white border-b border-slate-200 absolute w-full left-0 top-20 shadow-lg z-30">
            <div className="px-4 pt-3 pb-6 space-y-2">
              {MENU_HP.map(([t, href]) => (
                <a key={t} onClick={() => setMenuHp(false)} href={href} className="block px-4 py-2.5 rounded-lg text-secondary hover:bg-teal-50 hover:text-primary font-semibold">{t}</a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <a onClick={() => setMenuHp(false)} href="#virtual-tour" className="w-full text-center border border-primary text-primary py-2.5 rounded-lg font-bold">Virtual Tour 360°</a>
                <button onClick={() => { setMenuHp(false); setModalPPDB(true); }} className="w-full bg-primary text-white py-2.5 rounded-lg font-bold shadow-md">PPDB 2027 (Daftar Sekarang)</button>
                <a href="/admin" className="w-full text-center border border-slate-300 text-secondary py-2.5 rounded-lg font-bold"><i className="fa-solid fa-lock mr-1"></i> Login Admin</a>
              </div>
            </div>
          </div>
        )}
      </header>

      <section id="beranda" className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-teal-50/50 to-white pt-6 pb-12 md:py-20 lg:py-24">
        <div className="absolute top-10 left-4 w-12 h-12 bg-amber-200 rounded-full blur-xl opacity-60 animate-bounce-slow"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-teal-200 rounded-full blur-2xl opacity-50 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-blue-200 rounded-full blur-xl opacity-40 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left" data-aos="fade-right" data-aos-duration="1000">
              <span className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full mb-6 uppercase tracking-wide sm:tracking-wider shadow-sm text-center">
                <i className="fa-solid fa-shield-halved text-teal-600 animate-pulse"></i>
                {k.hero.lencana}
              </span>
              <h1 className="text-[28px] leading-snug sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-secondary leading-tight mb-6">
                {k.hero.judulAwal} <span className="text-primary relative inline-block">{k.hero.judulSorot}<span className="absolute bottom-0.5 left-0 w-full h-2 bg-amber-300 -z-10 rounded-full"></span></span>{k.hero.judulAkhir}
              </h1>
              <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">{k.hero.sambutan}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
                <button onClick={() => setModalPPDB(true)} className="group w-full sm:w-auto bg-gradient-to-r from-primary to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-teal-500/30 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                  <i className="fa-solid fa-graduation-cap group-hover:rotate-12 transition-transform"></i>
                  Daftar PPDB 2027
                  <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </button>
                <a href="#profil" className="w-full sm:w-auto border-2 border-slate-300 hover:border-primary text-secondary hover:text-primary bg-white/80 font-bold px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2">
                  <i className="fa-regular fa-circle-play text-primary"></i>
                  Jelajahi Profil
                </a>
              </div>
              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 border-t border-slate-200/80 pt-6">
                {k.hero.statistik.map((s, i) => (
                  <div key={i} className={`text-center lg:text-left ${i === 1 ? "border-x border-slate-200" : ""}`}>
                    <p className={`text-2xl font-extrabold ${["text-secondary", "text-primary", "text-accent"][i]}`}>{s.nilai}</p>
                    <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 relative" data-aos="fade-left" data-aos-duration="1200">
              <div className="relative mx-auto max-w-2xl lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:rotate-1 hover:scale-[1.01] transition-all duration-500">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.hero.foto} alt="Anak Sekolah SDN Tirtodranan Purworejo" className="w-full h-auto object-cover" />
                <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:bottom-6 glass-card p-3 sm:p-4 rounded-2xl flex items-center gap-3 sm:gap-4 shadow-xl border border-white/60">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-xl shrink-0 animate-bounce">
                    <i className="fa-solid fa-award"></i>
                  </div>
                  <div>
                    <h4 className="text-secondary font-bold text-sm sm:text-base">{k.hero.lencanaFotoJudul}</h4>
                    <p className="text-xs text-slate-600">{k.hero.lencanaFotoIsi}</p>
                  </div>
                </div>
              </div>
              <div className="hidden sm:block absolute -top-6 -right-6 bg-white p-3 rounded-2xl shadow-lg border border-slate-100 animate-float">
                <span className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                  <i className="fa-solid fa-circle-check"></i> {k.hero.lencanaMelayang}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {k.keunggulan.map((u, i) => (
              <div key={i} className={`p-6 rounded-2xl border hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ${IKON_KEUNGGULAN[i % 4][1]}`} data-aos="fade-up" data-aos-delay={String((i + 1) * 100)}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 ${IKON_KEUNGGULAN[i % 4][2]}`}>
                  <i className={`fa-solid ${IKON_KEUNGGULAN[i % 4][0]}`}></i>
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2">{u.judul}</h3>
                <p className="text-sm text-slate-600">{u.isi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="profil" className="py-12 md:py-16 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6" data-aos="fade-right">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.profil.foto} alt="Anak-anak belajar di ruang kelas SDN Tirtodranan" className="w-full h-auto object-cover" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  <i className="fa-solid fa-chalkboard-user mr-1"></i> {k.profil.lencanaFoto}
                </div>
              </div>
            </div>
            <div className="lg:col-span-6" data-aos="fade-left">
              <span className="text-sm font-bold text-primary tracking-wider uppercase">{k.profil.label}</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mt-2 mb-6 leading-tight">{k.profil.judul}</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">{k.profil.isi}</p>
              <div className="space-y-4">
                <div className="flex border-b border-slate-200">
                  {([["visi", "Visi"], ["misi", "Misi"], ["tujuan", "Motto"]] as const).map(([nilai, teks]) => (
                    <button key={nilai} onClick={() => setTab(nilai)} className={`py-2.5 px-5 border-b-2 font-medium text-sm transition ${tab === nilai ? "border-primary text-primary font-bold" : "border-transparent text-slate-500"}`}>{teks}</button>
                  ))}
                </div>
                {tab === "visi" && (
                  <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-all">
                    <p className="text-slate-700 italic font-medium">{k.profil.visi}</p>
                  </div>
                )}
                {tab === "misi" && (
                  <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-all">
                    <ul className="space-y-2 text-sm text-slate-600">
                      {k.profil.misi.map((m, i) => (
                        <li key={i} className="flex items-start gap-2"><i className="fa-solid fa-check text-emerald-500 mt-1"></i> {m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {tab === "tujuan" && (
                  <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-all">
                    <p className="text-slate-700 font-bold text-center text-lg text-primary">{k.profil.motto}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="prestasi" className="py-12 md:py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12" data-aos="fade-up">
            <span className="text-sm font-bold text-accent tracking-wider uppercase">{k.prestasi.label}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mt-2 mb-4">{k.prestasi.judul}</h2>
            <p className="text-slate-600">{k.prestasi.isi}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7" data-aos="fade-right">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.prestasi.foto} alt="Prestasi Siswa SD Negeri Tirtodranan" className="w-full h-auto object-cover" />
                <div className="absolute bottom-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  <i className="fa-solid fa-trophy mr-1"></i> {k.prestasi.lencanaFoto}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-6" data-aos="fade-left">
              <h3 className="text-xl font-bold text-secondary">{k.prestasi.judulDaftar}</h3>
              <div className="space-y-4">
                {k.prestasi.daftar.map((d, i) => (
                  <div key={i} className={`flex gap-4 p-4 rounded-xl border transition ${IKON_PRESTASI[i % 3][1]}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${IKON_PRESTASI[i % 3][2]}`}>
                      <i className={`fa-solid ${IKON_PRESTASI[i % 3][0]}`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary">{d.judul}</h4>
                      <p className="text-xs text-slate-600 mt-1">{d.isi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="akademik" className="py-12 md:py-16 bg-gradient-to-br from-teal-800 to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7" data-aos="fade-right">
              <span className="bg-teal-500/30 text-teal-300 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{k.ppdb.label}</span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-3 mb-6 leading-tight">{k.ppdb.judul}</h2>
              <p className="text-teal-100 mb-8 max-w-xl">{k.ppdb.isi}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-xl">
                  <i className="fa-solid fa-calendar-days text-accent text-xl"></i>
                  <div>
                    <p className="text-xs text-teal-200">{k.ppdb.gelombangLabel}</p>
                    <p className="font-bold text-sm">{k.ppdb.gelombang}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-xl">
                  <i className="fa-solid fa-id-card-clip text-accent text-xl"></i>
                  <div>
                    <p className="text-xs text-teal-200">{k.ppdb.usiaLabel}</p>
                    <p className="font-bold text-sm">{k.ppdb.usia}</p>
                  </div>
                </div>
              </div>
            </div>
            <div id="ppdb" className="lg:col-span-5 bg-white text-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-100" data-aos="fade-left">
              <h3 className="text-xl font-bold text-secondary mb-2">{k.ppdb.judulFormulir}</h3>
              <p className="text-xs text-slate-500 mb-6">{k.ppdb.isiFormulir}</p>
              <form onSubmit={(e) => kirimWA(e, "Pendaftaran PPDB SDN Tirtodranan")} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Lengkap Calon Siswa</label>
                  <input name="Nama Lengkap Calon Siswa" type="text" required placeholder="Contoh: Budi Santoso" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:outline-none text-sm transition" />
                </div>
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tanggal Lahir</label>
                    <input name="Tanggal Lahir" type="date" required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:outline-none text-sm transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Jenis Kelamin</label>
                    <select name="Jenis Kelamin" required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:outline-none text-sm transition">
                      <option value="">Pilih</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Orang Tua / Wali</label>
                  <input name="Nama Orang Tua / Wali" type="text" required placeholder="Nama Ibu / Ayah" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:outline-none text-sm transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">No. WhatsApp Aktif</label>
                  <input name="No. WhatsApp Aktif" type="tel" required placeholder="08xxxxxxxxxx" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:outline-none text-sm transition" />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary text-white font-bold py-3.5 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
                  Kirim Pendaftaran <i className="fa-solid fa-paper-plane ml-1"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section id="berita" className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-sm font-bold text-primary tracking-wider uppercase">{k.berita.label}</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-secondary mt-2">{k.berita.judul}</h2>
            </div>
            <a href="#berita" className="mt-4 md:mt-0 text-primary hover:text-teal-700 font-bold text-sm inline-flex items-center gap-1 group">
              Semua Berita <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {k.berita.daftar.map((b, i) => (
              <article key={i} className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 flex flex-col" data-aos="fade-up" data-aos-delay={String((i + 1) * 100)}>
                <div className="relative h-48 bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.foto} alt={b.judul} className="w-full h-full object-cover" />
                  <span className={`absolute top-4 left-4 text-white text-xs font-bold px-2.5 py-1 rounded-full ${WARNA_KATEGORI[i % 3]}`}>{b.kategori}</span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <time className="text-xs text-slate-400 font-medium mb-2"><i className="fa-regular fa-calendar mr-1"></i> {b.tanggal}</time>
                  <h3 className="font-bold text-secondary text-lg mb-2 hover:text-primary transition"><a href="#berita">{b.judul}</a></h3>
                  <p className="text-sm text-slate-600 mb-4 flex-1">{b.isi}</p>
                  <a href="#berita" className="text-primary font-bold text-sm inline-flex items-center gap-1 mt-auto group">Baca Selengkapnya <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-0.5 transition-transform"></i></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="virtual-tour" className="py-12 bg-teal-50 border-y border-teal-100 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10" data-aos="zoom-in">
          <div className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center text-2xl mx-auto mb-4 shadow-md animate-bounce-slow">
            <i className="fa-solid fa-vr-cardboard"></i>
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-secondary mb-3">{k.tour.judul}</h3>
          <p className="text-slate-600 max-w-xl mx-auto mb-6 text-sm md:text-base">{k.tour.isi}</p>
          {k.tour.tautan ? (
            <a href={k.tour.tautan} target="_blank" rel="noreferrer" className="inline-block bg-primary hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-full shadow-lg transition">
              <i className="fa-solid fa-street-view mr-1"></i> Mulai Tour Virtual 360°
            </a>
          ) : (
            <button onClick={() => alert("Fitur Virtual Tour 360° sedang memuat model panorama sekolah...")} className="bg-primary hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-full shadow-lg transition">
              <i className="fa-solid fa-street-view mr-1"></i> Mulai Tour Virtual 360°
            </button>
          )}
        </div>
      </section>

      <section id="kontak" className="py-12 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5" data-aos="fade-right">
              <span className="text-sm font-bold text-primary tracking-wider uppercase">{k.kontak.label}</span>
              <h2 className="text-3xl font-extrabold text-secondary mt-2 mb-6">{k.kontak.judul}</h2>
              <p className="text-slate-600 mb-8">{k.kontak.isi}</p>
              <div className="space-y-5">
                {([["fa-location-dot", "Alamat Sekolah", k.kontak.alamat], ["fa-phone", "Telepon / WhatsApp", k.kontak.telepon], ["fa-envelope", "Email Resmi", k.kontak.email]] as const).map(([ikon, judul, isi]) => (
                  <div key={judul} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center text-lg shrink-0">
                      <i className={`fa-solid ${ikon}`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary text-sm">{judul}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">{isi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200 bg-white p-2 h-72 sm:h-96">
                <iframe src={k.kontak.peta} className="w-full h-full rounded-2xl border-0" allowFullScreen loading="lazy" title="Peta lokasi sekolah"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-secondary text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={k.logo} alt="Tut Wuri Handayani" className="w-10 h-10 object-contain" />
                <div>
                  <h3 className="font-bold text-lg leading-tight">{k.nama}</h3>
                  <p className="text-xs text-teal-300 uppercase">{k.daerah}</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 max-w-sm mb-4">{k.footer.isi}</p>
              <div className="flex gap-3">
                {([["fa-facebook-f", k.footer.facebook], ["fa-instagram", k.footer.instagram], ["fa-youtube", k.footer.youtube], ["fa-tiktok", k.footer.tiktok]] as const).map(([ikon, href]) => (
                  <a key={ikon} href={href} className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center text-sm transition"><i className={`fa-brands ${ikon}`}></i></a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-teal-300">Tautan Cepat</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="#beranda" className="hover:text-white transition">Beranda</a></li>
                <li><a href="#profil" className="hover:text-white transition">Profil Sekolah</a></li>
                <li><a href="#akademik" className="hover:text-white transition">Akademik</a></li>
                <li><a href="#prestasi" className="hover:text-white transition">Prestasi & Kegiatan</a></li>
                <li><a href="#ppdb" className="hover:text-white transition">PPDB 2027</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-teal-300">Portal & Informasi</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><a href="#" className="hover:text-white transition"><i className="fa-solid fa-graduation-cap mr-1 text-xs"></i> Rapor Digital</a></li>
                <li><a href="#" className="hover:text-white transition"><i className="fa-solid fa-book mr-1 text-xs"></i> E-Library</a></li>
                <li><a href="#berita" className="hover:text-white transition"><i className="fa-solid fa-images mr-1 text-xs"></i> Galeri Kegiatan</a></li>
                <li><a href="/admin" className="hover:text-white transition"><i className="fa-solid fa-lock mr-1 text-xs"></i> Login Admin</a></li>
              </ul>
              <div className="mt-4 pt-2 border-t border-white/10">
                <span className="inline-flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-md text-xs font-mono text-emerald-300 border border-emerald-500/30">
                  <i className="fa-solid fa-cloud-arrow-up"></i> Deployed via Vercel
                </span>
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
            <p>{k.footer.hakCipta}</p>
            <p className="mt-2 sm:mt-0">{k.footer.catatan}</p>
          </div>
        </div>
      </footer>

      {modalPPDB && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full max-h-[92dvh] overflow-y-auto shadow-2xl relative">
            <button onClick={() => setModalPPDB(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600" aria-label="Tutup">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                <i className="fa-solid fa-graduation-cap"></i>
              </div>
              <h3 className="text-xl font-bold text-secondary">{k.ppdb.label}</h3>
              <p className="text-xs text-slate-500 mt-1">Konfirmasi Pendaftaran SDN Tirtodranan Purworejo</p>
            </div>
            <form onSubmit={(e) => kirimWA(e, "Konfirmasi Pendaftaran PPDB SDN Tirtodranan")} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Calon Siswa</label>
                <input name="Nama Calon Siswa" type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">No. WA Orang Tua</label>
                <input name="No. WA Orang Tua" type="tel" required placeholder="08xxxxxxxxxx" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-primary focus:outline-none" />
              </div>
              <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-md hover:bg-teal-700 transition">
                Kirim Formulir <i className="fa-solid fa-paper-plane ml-1"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

"use client";
import { useEffect, useState } from "react";

type Nilai = string | Nilai[] | { [k: string]: Nilai };
const kotak = "w-full rounded-xl border border-daun/40 bg-white p-2.5 text-tinta dark:bg-white/10 dark:text-krem";
const utama = "rounded-full bg-linear-to-r from-[#0f766e] to-[#a87a22] px-6 py-2.5 font-bold text-white shadow transition hover:-translate-y-0.5";
const kosong = (v: Nilai): Nilai => typeof v === "string" ? "" : Array.isArray(v) ? v.map(kosong) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, kosong(x)]));

// Nama kolom dalam Bahasa Indonesia agar mudah diisi tanpa paham kode.
const LABEL: Record<string, string> = {
  nama: "Nama sekolah", daerah: "Daerah", kabupaten: "Kabupaten",
  url: "Alamat website (setelah deploy)", judulHero: "Judul besar Beranda",
  deskripsiHero: "Kalimat pembuka Beranda", npsn: "NPSN", akreditasi: "Akreditasi",
  alamat: "Alamat lengkap", telepon: "Nomor telepon / WhatsApp (tampil)",
  whatsapp: "Nomor WhatsApp formulir (format 628…)", email: "Email sekolah",
  jamLayanan: "Jam layanan", kepala: "Nama kepala sekolah",
  sambutan: "Sambutan kepala sekolah", fotoKepala: "Foto kepala sekolah",
  logo: "Logo sekolah", fotoSekolah: "Foto utama Beranda (gedung & siswa)",
  kartu: "Kartu statistik Beranda", agenda: "Agenda & berita Beranda",
  galeri: "Foto galeri", halaman: "Isi halaman-halaman",
  ikon: "Ikon (emoji)", nilai: "Angka / nilai", label: "Keterangan kartu",
  tanggal: "Tanggal", kategori: "Kategori", judul: "Judul", foto: "Foto",
  pengantar: "Kalimat pembuka halaman", isi: "Isi teks (pisahkan paragraf dengan baris kosong)",
  poin: "Daftar poin", tahapan: "Tahapan PPDB", jadwal: "Jadwal PPDB", faq: "Tanya jawab",
  tahap: "Tahapan", tanya: "Pertanyaan", jawab: "Jawaban",
  profil: "Halaman Profil", guru: "Halaman Guru", akademik: "Halaman Akademik",
  prestasi: "Halaman Prestasi", berita: "Halaman Berita", ppdb: "Halaman PPDB 2027",
  kesiswaan: "Halaman Kesiswaan", kontak: "Halaman Kontak",
};
const labelDari = (nama: string) => LABEL[nama] ?? nama.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

function Isian({ nama, v, ubah, pesan }: { nama: string; v: Nilai; ubah: (n: Nilai) => void; pesan: (s: string) => void }) {
  if (Array.isArray(v)) return (
    <fieldset className="space-y-3">
      <legend className="pt-2 font-extrabold">{labelDari(nama)}</legend>
      {v.map((x, i) => (
        <div key={i} className="space-y-2 rounded-2xl border border-daun/30 p-3">
          <Isian nama={`${labelDari(nama)} ${i + 1}`} v={x} pesan={pesan} ubah={(n) => ubah(v.map((o, j) => (j === i ? n : o)))} />
          {v.length > 1 && <button type="button" className="text-sm font-bold text-red-600" onClick={() => ubah(v.filter((_, j) => j !== i))}>🗑 Hapus ini</button>}
        </div>
      ))}
      <button type="button" className={utama} onClick={() => ubah([...v, kosong(v[0])])}>＋ Tambah {labelDari(nama).toLowerCase()}</button>
    </fieldset>
  );
  if (typeof v === "object") return (
    <fieldset className="space-y-3">
      <legend className="pt-2 font-extrabold">{labelDari(nama)}</legend>
      {Object.entries(v).map(([k, x]) => <Isian key={k} nama={k} v={x} pesan={pesan} ubah={(n) => ubah({ ...v, [k]: n })} />)}
    </fieldset>
  );
  const foto = ["foto", "logo", "fotoSekolah", "fotoKepala"].includes(nama);
  const panjang = ["isi", "sambutan", "deskripsiHero", "pengantar", "jawab"].includes(nama);
  const unggah = async (f?: File) => {
    if (!f) return;
    pesan("Mengunggah foto…");
    const data = new FormData();
    data.append("file", f);
    const r = await fetch("/api/admin", { method: "POST", body: data });
    const j = await r.json().catch(() => ({ pesan: "Gagal mengunggah" }));
    if (r.ok) ubah(j.path);
    pesan(r.ok ? "Foto terunggah. Jangan lupa klik Simpan di bawah." : j.pesan);
  };
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold">{labelDari(nama)}</span>
      {foto ? (
        <span className="block space-y-2">
          {v ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v} alt="" className="h-36 w-full max-w-sm rounded-2xl object-cover shadow" />
          ) : <span className="grid h-24 max-w-sm place-items-center rounded-2xl border-2 border-dashed border-daun/40 text-sm opacity-70">Belum ada foto</span>}
          <input type="file" accept="image/png,image/jpeg,image/webp" className={kotak} onChange={(e) => unggah(e.target.files?.[0])} />
          <small className="opacity-70">JPG, PNG, atau WebP, maksimal 3 MB. {v && <>Foto sekarang: {v}</>}</small>
        </span>
      ) : panjang ? (
        <textarea rows={5} className={kotak} value={v} onChange={(e) => ubah(e.target.value)} />
      ) : (
        <input className={kotak} value={v} onChange={(e) => ubah(e.target.value)} />
      )}
    </label>
  );
}

const BAGIAN: [string, string, string[]][] = [
  ["🏫 Identitas, kontak & Beranda", "Nama, alamat, WhatsApp, judul Beranda, sambutan, logo, dan foto utama.", ["nama", "daerah", "kabupaten", "url", "judulHero", "deskripsiHero", "npsn", "akreditasi", "alamat", "telepon", "whatsapp", "email", "jamLayanan", "kepala", "sambutan", "fotoKepala", "logo", "fotoSekolah"]],
  ["📊 Kartu statistik Beranda", "Lima kartu angka di bawah foto utama.", ["kartu"]],
  ["📰 Agenda & berita", "Tiga kartu berita di Beranda dan halaman Berita.", ["agenda"]],
  ["🖼️ Galeri foto", "Foto-foto kegiatan di halaman Galeri.", ["galeri"]],
  ["📄 Isi halaman-halaman", "Profil, Guru, Akademik, Prestasi, Berita, PPDB, Kesiswaan, Kontak.", ["halaman"]],
];

export default function Admin() {
  const [konten, setKonten] = useState<Record<string, Nilai> | null>(null);
  const [pesan, setPesan] = useState("");
  const [akun, setAkun] = useState({ user: "", sandi: "" });
  const [lihatSandi, setLihatSandi] = useState(false);
  const muat = async () => { const r = await fetch("/api/admin"); if (r.ok) setKonten(await r.json()); };
  useEffect(() => { muat(); }, []);
  const kirim = async (body: object) => {
    setPesan("Memproses…");
    const r = await fetch("/api/admin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setPesan((await r.json()).pesan);
    return r.ok;
  };
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10">
      <h1 className="text-3xl">{konten ? "Kelola Website" : "🔐 Login Admin"}</h1>
      <p className="opacity-80">
        {konten
          ? "Isi teks dan foto pada bagian-bagian di bawah, lalu klik Simpan. Website diperbarui otomatis dalam 1–3 menit. Kolom bertanda [isi …] adalah data yang belum diisi."
          : "Masuk untuk mengisi teks dan foto website sekolah."}
      </p>
      {!konten ? (
        <form className="lempung mx-auto max-w-md space-y-4" onSubmit={async (e) => { e.preventDefault(); if (await kirim({ aksi: "login", ...akun })) muat(); }}>
          <label className="block"><span className="mb-1 block text-sm font-bold">Username</span>
            <input required autoComplete="username" placeholder="Username admin" className={kotak}
              value={akun.user} onChange={(e) => setAkun({ ...akun, user: e.target.value })} />
          </label>
          <label className="block"><span className="mb-1 block text-sm font-bold">Password</span>
            <span className="relative block">
              <input required type={lihatSandi ? "text" : "password"} autoComplete="current-password" placeholder="Password admin" className={`${kotak} pr-16`}
                value={akun.sandi} onChange={(e) => setAkun({ ...akun, sandi: e.target.value })} />
              <button type="button" onClick={() => setLihatSandi(!lihatSandi)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-bold text-daun">
                {lihatSandi ? "Sembunyi" : "Lihat"}
              </button>
            </span>
          </label>
          <button className={`${utama} w-full`}>Masuk</button>
          <p role="status" className="text-center font-bold">{pesan}</p>
        </form>
      ) : (
        <>
          {BAGIAN.map(([judul, ket, kunci], i) => (
            <details key={judul} open={i === 0} className="lempung group">
              <summary className="cursor-pointer list-none marker:hidden">
                <span className="text-lg font-extrabold">{judul}</span>
                <span aria-hidden className="float-right transition group-open:rotate-180">⌄</span>
                <span className="block text-sm font-normal opacity-75">{ket}</span>
              </summary>
              <div className="mt-4 space-y-4 border-t border-dashed border-daun/30 pt-4">
                {kunci.filter((k) => k in konten).map((k) => (
                  <Isian key={k} nama={k} v={konten[k]} pesan={setPesan}
                    ubah={(n) => setKonten({ ...konten, [k]: n })} />
                ))}
              </div>
            </details>
          ))}
          <div className="sticky bottom-3 flex flex-wrap items-center gap-3 rounded-3xl border border-daun/30 bg-white/90 p-3 shadow-xl backdrop-blur dark:bg-[#12294d]/90">
            <button className={utama} onClick={() => kirim({ konten })}>💾 Simpan Semua</button>
            <button className="rounded-full border border-daun/40 px-5 py-2.5 font-bold"
              onClick={async () => { await kirim({ aksi: "keluar" }); setKonten(null); }}>Keluar</button>
            <p role="status" className="font-bold">{pesan}</p>
          </div>
        </>
      )}
    </div>
  );
}

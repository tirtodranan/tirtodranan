"use client";
import { useEffect, useState } from "react";

type Nilai = string | Nilai[] | { [k: string]: Nilai };
const kotak = "w-full rounded-xl border border-teal-600/40 bg-white p-2.5 text-slate-800";
const utama = "rounded-full bg-linear-to-r from-[#0f766e] to-[#a87a22] px-6 py-2.5 font-bold text-white shadow transition hover:-translate-y-0.5";
const kosong = (v: Nilai): Nilai => typeof v === "string" ? "" : Array.isArray(v) ? v.map(kosong) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, kosong(x)]));

// Nama kolom dalam Bahasa Indonesia agar mudah diisi tanpa paham kode.
const LABEL: Record<string, string> = {
  nama: "Nama sekolah", daerah: "Daerah (di bawah nama sekolah)", url: "Alamat website",
  logo: "Logo sekolah", pengumuman: "Teks pengumuman paling atas",
  hero: "Bagian utama (hero)", lencana: "Lencana di atas judul", judulAwal: "Judul — bagian awal",
  judulSorot: "Judul — kata berwarna teal", judulAkhir: "Judul — bagian akhir",
  sambutan: "Kalimat sambutan di bawah judul", foto: "Foto", lencanaFotoJudul: "Judul lencana di atas foto",
  lencanaFotoIsi: "Isi lencana di atas foto", lencanaFoto: "Lencana di atas foto", lencanaMelayang: "Lencana melayang kanan atas foto",
  statistik: "Angka statistik", nilai: "Angka", label: "Keterangan",
  keunggulan: "Empat kartu keunggulan", judul: "Judul", isi: "Isi teks",
  profil: "Bagian Profil", visi: "Visi", misi: "Misi (satu baris satu poin)", motto: "Motto",
  prestasi: "Bagian Prestasi", judulDaftar: "Judul daftar program", daftar: "Daftar",
  ppdb: "Bagian PPDB & formulir", gelombangLabel: "Keterangan gelombang", gelombang: "Jadwal gelombang",
  usiaLabel: "Keterangan syarat usia", usia: "Syarat usia", judulFormulir: "Judul formulir", isiFormulir: "Keterangan formulir",
  berita: "Bagian Berita", kategori: "Kategori", tanggal: "Tanggal",
  kontak: "Bagian Kontak", alamat: "Alamat sekolah", telepon: "Telepon / WhatsApp (tampil)",
  whatsapp: "Nomor WhatsApp tujuan formulir (format 628…)", email: "Email resmi", peta: "Tautan peta Google Maps (embed)",
  footer: "Bagian bawah (footer)", facebook: "Tautan Facebook", instagram: "Tautan Instagram",
  youtube: "Tautan YouTube", tiktok: "Tautan TikTok", hakCipta: "Teks hak cipta", catatan: "Catatan paling bawah",
};
const labelDari = (nama: string) => LABEL[nama] ?? nama.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

function Isian({ nama, v, ubah, pesan, sibuk, terunggah }: { nama: string; v: Nilai; ubah: (n: Nilai) => void; pesan: (s: string) => void; sibuk: (d: number) => void; terunggah: () => void }) {
  if (Array.isArray(v)) return (
    <fieldset className="space-y-3">
      <legend className="pt-2 font-extrabold">{labelDari(nama)}</legend>
      {v.map((x, i) => (
        <div key={i} className="space-y-2 rounded-2xl border border-teal-600/30 p-3">
          <Isian nama={`${labelDari(nama)} ${i + 1}`} v={x} pesan={pesan} sibuk={sibuk} terunggah={terunggah} ubah={(n) => ubah(v.map((o, j) => (j === i ? n : o)))} />
          {v.length > 1 && <button type="button" className="text-sm font-bold text-red-600" onClick={() => ubah(v.filter((_, j) => j !== i))}>🗑 Hapus ini</button>}
        </div>
      ))}
      <button type="button" className={utama} onClick={() => ubah([...v, kosong(v[0])])}>＋ Tambah {labelDari(nama).toLowerCase()}</button>
    </fieldset>
  );
  if (typeof v === "object") return (
    <fieldset className="space-y-3">
      <legend className="pt-2 font-extrabold">{labelDari(nama)}</legend>
      {Object.entries(v).map(([k, x]) => <Isian key={k} nama={k} v={x} pesan={pesan} sibuk={sibuk} terunggah={terunggah} ubah={(n) => ubah({ ...v, [k]: n })} />)}
    </fieldset>
  );
  const foto = ["foto", "logo", "fotoSekolah", "fotoKepala"].includes(nama);
  const [pratinjau, setPratinjau] = useState("");
  const panjang = ["isi", "sambutan", "visi", "pengumuman", "peta"].includes(nama);
  const unggah = async (f?: File) => {
    if (!f) return;
    pesan("Menyiapkan foto…");
    sibuk(1);
    try {
      // Kecilkan foto besar otomatis di browser agar selalu bisa diunggah.
      let berkas: Blob = f;
      let namaBerkas = f.name;
      try {
        const bmp = await createImageBitmap(f);
        const skala = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        if (skala < 1 || f.size > 900_000) {
          const c = document.createElement("canvas");
          c.width = Math.round(bmp.width * skala);
          c.height = Math.round(bmp.height * skala);
          c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
          berkas = await new Promise<Blob>((ok, gagal) => c.toBlob((b) => (b ? ok(b) : gagal(new Error("gagal"))), "image/jpeg", 0.85));
          namaBerkas = "foto.jpg";
        }
      } catch { /* format tidak terbaca canvas: unggah apa adanya */ }
      pesan("Mengunggah foto… tunggu sampai muncul pesan tersimpan.");
      const data = new FormData();
      data.append("file", berkas, namaBerkas);
      const r = await fetch("/api/admin", { method: "POST", body: data });
      const j = await r.json().catch(() => ({ pesan: `Gagal mengunggah (kode ${r.status}). Coba lagi.` }));
      if (!r.ok) throw new Error(j.pesan || "Gagal mengunggah");
      ubah(j.path);
      pesan("Foto terunggah ✓ Menyimpan otomatis…");
      terunggah();
    } catch (e) {
      pesan(e instanceof Error ? e.message : "Gagal mengunggah. Coba lagi.");
    } finally {
      sibuk(-1);
    }
  };
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold">{labelDari(nama)}</span>
      {foto ? (
        <span className="block space-y-2">
          {v ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pratinjau || v} alt="" className="h-36 w-full max-w-sm rounded-2xl object-cover shadow" />
          ) : <span className="grid h-24 max-w-sm place-items-center rounded-2xl border-2 border-dashed border-teal-600/40 text-sm opacity-70">Belum ada foto</span>}
          <input type="file" accept="image/png,image/jpeg,image/webp" className={kotak} onChange={(e) => { const f = e.target.files?.[0]; if (f) setPratinjau(URL.createObjectURL(f)); unggah(f); }} />
          <small className="opacity-70">JPG, PNG, atau WebP. Foto besar otomatis dikecilkan. {v && <>Foto sekarang: {v}</>}</small>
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
  ["🏫 Identitas & pengumuman atas", "Nama sekolah, daerah, logo, alamat website, dan teks pengumuman PPDB paling atas.", ["nama", "daerah", "url", "logo", "pengumuman"]],
  ["🌟 Bagian utama (hero)", "Lencana, judul besar, sambutan, foto utama, dan tiga angka statistik.", ["hero"]],
  ["✨ Empat kartu keunggulan", "Kurikulum Merdeka, Literasi Digital, Karakter Pancasila, Ekstrakurikuler Juara.", ["keunggulan"]],
  ["📖 Profil, visi, misi, motto", "Foto kelas, teks tentang kami, dan tab Visi / Misi / Motto.", ["profil"]],
  ["🏆 Prestasi & ekstrakurikuler", "Foto prestasi, lencana juara, dan daftar program unggulan.", ["prestasi"]],
  ["🎓 PPDB & formulir pendaftaran", "Judul PPDB, jadwal gelombang, syarat usia, dan keterangan formulir. Isian formulir terkirim ke WhatsApp di bagian Kontak.", ["ppdb"]],
  ["📰 Berita & pengumuman", "Tiga kartu berita: kategori, tanggal, judul, isi, foto.", ["berita"]],
  ["📍 Kontak & peta", "Alamat, telepon, WhatsApp tujuan formulir, email, dan peta.", ["kontak"]],
  ["🔻 Bagian bawah (footer)", "Teks penutup, tautan media sosial, dan hak cipta.", ["footer"]],
];

export default function Admin() {
  const [konten, setKonten] = useState<Record<string, Nilai> | null>(null);
  const [pesan, setPesan] = useState("");
  const [akun, setAkun] = useState({ user: "", sandi: "" });
  const [lihatSandi, setLihatSandi] = useState(false);
  const [mengunggah, setMengunggah] = useState(0);
  const [perluSimpan, setPerluSimpan] = useState(false);
  const muat = async () => { const r = await fetch("/api/admin"); if (r.ok) setKonten(await r.json()); };
  useEffect(() => { muat(); }, []);
  useEffect(() => {
    if (!perluSimpan || !konten) return;
    setPerluSimpan(false);
    kirim({ konten }).then((ok) => { if (ok) setPesan("Foto tersimpan ✓ Website berubah dalam 1–3 menit, lalu refresh halamannya."); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perluSimpan, konten]);
  const kirim = async (body: object) => {
    setPesan("Memproses…");
    const r = await fetch("/api/admin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setPesan((await r.json()).pesan);
    return r.ok;
  };
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-10">
      <a href="https://sdtirtodranan.vercel.app/" className="inline-flex items-center gap-2 rounded-full border border-teal-600/40 px-4 py-2 text-sm font-bold hover:bg-teal-600/10">← Kembali ke Website Sekolah</a>
      <h1 className="text-3xl">{konten ? "Kelola Website" : "🔐 Login Admin"}</h1>
      <p className="opacity-80">
        {konten
          ? "Isi teks dan foto pada bagian-bagian di bawah, lalu klik Simpan. Website diperbarui otomatis dalam 1–3 menit. Semua teks dan foto website bisa diubah dari sini."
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
              <div className="mt-4 space-y-4 border-t border-dashed border-teal-600/30 pt-4">
                {kunci.filter((k) => k in konten).map((k) => (
                  <Isian key={k} nama={k} v={konten[k]} pesan={setPesan} sibuk={(d) => setMengunggah((n) => Math.max(0, n + d))} terunggah={() => setPerluSimpan(true)}
                    ubah={(n) => setKonten({ ...konten, [k]: n })} />
                ))}
              </div>
            </details>
          ))}
          <div className="sticky bottom-3 flex flex-wrap items-center gap-3 rounded-3xl border border-teal-600/30 bg-white/90 p-3 shadow-xl backdrop-blur dark:bg-[#12294d]/90">
            <button className={utama} disabled={mengunggah > 0} style={mengunggah > 0 ? { opacity: .5 } : undefined} onClick={() => kirim({ konten })}>{mengunggah > 0 ? "⏳ Mengunggah foto…" : "💾 Simpan Semua"}</button>
            <button className="rounded-full border border-teal-600/40 px-5 py-2.5 font-bold"
              onClick={async () => { await kirim({ aksi: "keluar" }); setKonten(null); }}>Keluar</button>
            <p role="status" className="font-bold">{pesan}</p>
          </div>
        </>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { sekolah } from "@/data/sekolah";

const kotak = "w-full rounded-xl border border-daun/40 bg-white p-3 text-tinta dark:bg-white/10 dark:text-krem";

export default function FormulirKontak() {
  const [nama, setNama] = useState("");
  const [keperluan, setKeperluan] = useState("Info PPDB / penerimaan murid baru");
  const [pesan, setPesan] = useState("");
  const [peringatan, setPeringatan] = useState("");

  const kirim = (e: React.FormEvent) => {
    e.preventDefault();
    const nomor = sekolah.whatsapp.replace(/\D/g, "");
    if (/x/i.test(sekolah.whatsapp) || nomor.length < 10) {
      setPeringatan("Nomor WhatsApp sekolah belum diisi. Isi lewat halaman admin (kolom whatsapp).");
      return;
    }
    const teks = `Halo ${sekolah.nama}, saya ${nama}.\nKeperluan: ${keperluan}\n\n${pesan}`;
    window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(teks)}`, "_blank", "noopener");
  };

  return (
    <form onSubmit={kirim} className="space-y-4">
      <label className="block font-semibold">Nama Bapak/Ibu
        <input required value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name"
          placeholder="Contoh: Ibu Sari" className={`${kotak} mt-1`} />
      </label>
      <label className="block font-semibold">Keperluan
        <select value={keperluan} onChange={(e) => setKeperluan(e.target.value)} className={`${kotak} mt-1`}>
          <option>Info PPDB / penerimaan murid baru</option>
          <option>Info kegiatan sekolah</option>
          <option>Administrasi & surat-menyurat</option>
          <option>Lainnya</option>
        </select>
      </label>
      <label className="block font-semibold">Pesan
        <textarea required rows={4} value={pesan} onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis pertanyaan Bapak/Ibu di sini…" className={`${kotak} mt-1`} />
      </label>
      <button type="submit" className="rounded-full bg-linear-to-r from-[#0f766e] to-[#a87a22] px-7 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5">
        Kirim via WhatsApp →
      </button>
      {peringatan && <p role="alert" className="font-semibold text-red-600">{peringatan}</p>}
      <p className="text-sm opacity-75">Pesan terkirim lewat WhatsApp sekolah. Tidak ada data yang disimpan di website.</p>
    </form>
  );
}

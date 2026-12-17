// Seluruh isi website diubah lewat /admin (data/konten.json).
import konten from "./konten.json";
export const sekolah = konten;
export const { kartu, agenda, galeri } = konten;

export const menu = [
  ["profil", "Profil"], ["guru", "Guru"], ["akademik", "Akademik"], ["prestasi", "Prestasi"],
  ["galeri", "Galeri"], ["berita", "Berita"], ["ppdb", "PPDB 2027"], ["kesiswaan", "Kesiswaan"], ["kontak", "Kontak"],
] as const;

export const menuUtama = [
  ["profil", "Profil"], ["akademik", "Akademik"], ["kesiswaan", "Kesiswaan"],
  ["galeri", "Galeri"], ["berita", "Berita"],
] as const;

export const akses = [
  ["📄 Akademik", "/akademik"], ["📖 Kesiswaan", "/kesiswaan"],
  ["🖼️ Galeri kegiatan", "/galeri"], ["📞 Hubungi kami", "/kontak"],
  ["👩‍🏫 Guru", "/guru"], ["🏆 Prestasi", "/prestasi"],
] as const;

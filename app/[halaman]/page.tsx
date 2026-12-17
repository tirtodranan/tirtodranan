import { redirect } from "next/navigation";
const TUJUAN: Record<string, string> = { profil: "/#profil", guru: "/#profil", akademik: "/#akademik", prestasi: "/#prestasi", galeri: "/#berita", berita: "/#berita", ppdb: "/#ppdb", kesiswaan: "/#prestasi", kontak: "/#kontak" };
export default async function Halaman({ params }: { params: Promise<{ halaman: string }> }) {
  const { halaman } = await params;
  redirect(TUJUAN[halaman] ?? "/");
}

import Tombol from "@/components/Tombol";

export default function TidakDitemukan() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p aria-hidden className="text-8xl font-extrabold text-[#12294d] dark:text-white">4<span className="text-daun">0</span>4</p>
      <h1 className="mt-4 text-3xl">Halaman Tidak Ditemukan</h1>
      <p className="my-5 opacity-80">Alamat yang Bapak/Ibu tuju tidak ada atau sudah pindah. Silakan kembali ke Beranda.</p>
      <Tombol href="/">Kembali ke Beranda</Tombol>
    </section>
  );
}

import Link from "next/link";
export default function TidakDitemukan() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p aria-hidden className="text-8xl font-extrabold text-secondary">4<span className="text-primary">0</span>4</p>
      <h1 className="mt-4 text-3xl font-bold text-secondary">Halaman Tidak Ditemukan</h1>
      <p className="my-5 text-slate-600">Alamat yang Bapak/Ibu tuju tidak ada atau sudah pindah. Silakan kembali ke Beranda.</p>
      <Link href="/" className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-full shadow-md hover:bg-teal-700 transition">Kembali ke Beranda</Link>
    </section>
  );
}

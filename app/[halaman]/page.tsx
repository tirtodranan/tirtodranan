import type { Metadata } from "next";
import Link from "next/link";
import { agenda, galeri, menu, sekolah } from "@/data/sekolah";
import Tombol from "@/components/Tombol";
import FormulirKontak from "@/components/FormulirKontak";

type Halaman = {
  pengantar: string; isi: string; foto: string; poin: string[];
  tahapan?: { judul: string; isi: string }[];
  jadwal?: { tahap: string; tanggal: string }[];
  faq?: { tanya: string; jawab: string }[];
};
type Props = { params: Promise<{ halaman: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => menu.map(([halaman]) => ({ halaman }));
const namaDari = (slug: string) => menu.find(([h]) => h === slug)?.[1] ?? "";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).halaman;
  const data = sekolah.halaman[slug as keyof typeof sekolah.halaman] as unknown as Halaman;
  return { title: namaDari(slug), description: data?.pengantar };
}

export default async function Halaman({ params }: Props) {
  const slug = (await params).halaman;
  const data = sekolah.halaman[slug as keyof typeof sekolah.halaman] as unknown as Halaman;
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-r from-[#0e2140] via-[#123b5c] to-[#0e6b5e] px-4 py-16 text-white">
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-semibold text-white/80"><Link href="/" className="hover:underline">Beranda</Link> › {namaDari(slug)}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{namaDari(slug)}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{data.pengantar}</p>
        </div>
        <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full">
          <path d="M0 52Q520 160 1440 12V120H0z" className="fill-krem dark:fill-malam" />
        </svg>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-10">
        <section className="lempung">
          {data.foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.foto} alt="" className="mb-6 w-full rounded-2xl object-cover" />
          )}
          <div className="max-w-3xl space-y-4 text-[1.05rem] leading-relaxed">
            {data.isi.split(/\n\s*\n/).map((paragraf, i) => <p key={i}>{paragraf}</p>)}
          </div>
          {data.poin.length > 0 && (
            <ul className="mt-6 grid max-w-3xl gap-3">
              {data.poin.map((p) => (
                <li key={p} className="flex gap-3 font-semibold">
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-daun text-sm text-white shadow">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {data.tahapan && (
          <section className="lempung" aria-labelledby="judul-alur">
            <h2 id="judul-alur" className="mb-6 text-2xl">Alur Pendaftaran</h2>
            <ol className="relative space-y-5 border-l-4 border-dashed border-daun/40 pl-10">
              {data.tahapan.map((t, i) => (
                <li key={t.judul} className="relative">
                  <span aria-hidden className="absolute -left-[3.35rem] grid size-11 place-items-center rounded-full border-[3px] border-daun bg-white font-extrabold text-[#12294d] shadow dark:bg-[#12294d] dark:text-white">{i + 1}</span>
                  <h3 className="text-lg">{t.judul}</h3>
                  <p className="opacity-85">{t.isi}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {data.jadwal && (
          <section className="lempung" aria-labelledby="judul-jadwal">
            <h2 id="judul-jadwal" className="mb-4 text-2xl">Jadwal PPDB 2027/2028</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-80 border-collapse overflow-hidden rounded-2xl text-left">
                <thead><tr className="bg-[#12294d] text-white"><th className="p-3">Tahapan</th><th className="p-3">Tanggal</th></tr></thead>
                <tbody>
                  {data.jadwal.map((j) => (
                    <tr key={j.tahap} className="border-b border-dashed border-daun/30">
                      <td className="p-3 font-semibold">{j.tahap}</td><td className="p-3">{j.tanggal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {data.faq && (
          <section aria-labelledby="judul-faq" className="space-y-3">
            <h2 id="judul-faq" className="text-2xl">Sering Ditanyakan</h2>
            {data.faq.map((f) => (
              <details key={f.tanya} className="lempung group">
                <summary className="cursor-pointer list-none font-bold marker:hidden">
                  {f.tanya} <span aria-hidden className="float-right transition group-open:rotate-180">⌄</span>
                </summary>
                <p className="mt-3 opacity-85">{f.jawab}</p>
              </details>
            ))}
          </section>
        )}

        {slug === "galeri" && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Foto kegiatan sekolah">
            {galeri.map((g) => (
              <figure key={g.judul} className="group overflow-hidden rounded-3xl bg-white shadow-lg dark:bg-white/10">
                {g.foto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={g.foto} alt={g.judul} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div aria-hidden className="grid aspect-[4/3] place-items-center bg-linear-to-br from-[#14806f] to-[#12294d] text-4xl text-white">🖼️</div>
                )}
                <figcaption className="p-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-daun">{g.kategori}</span>
                  <span className="block font-bold">{g.judul}</span>
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        {slug === "berita" && (
          <section className="grid gap-4 sm:grid-cols-3" aria-label="Berita dan agenda">
            {agenda.map((a, n) => (
              <article key={n} className="group relative h-52 overflow-hidden rounded-3xl text-white shadow-lg">
                <span aria-hidden className="absolute inset-0 bg-linear-to-br from-[#14806f] to-[#12294d] bg-cover bg-center transition duration-500 group-hover:scale-110"
                  style={a.foto ? { backgroundImage: `url(${a.foto})` } : undefined} />
                <span className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">{a.kategori}</span>
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent p-4 pt-10">
                  <span className="block text-xs opacity-85">{a.tanggal}</span>
                  <b>{a.judul}</b>
                </span>
              </article>
            ))}
          </section>
        )}

        {slug === "kontak" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="lempung" aria-labelledby="judul-formulir">
              <h2 id="judul-formulir" className="mb-1 text-2xl">Formulir Kontak</h2>
              <p className="mb-5 opacity-80">📍 {sekolah.alamat}, {sekolah.daerah}<br />
                💬 {sekolah.telepon} · ✉️ {sekolah.email}<br />🕐 {sekolah.jamLayanan}</p>
              <FormulirKontak />
            </section>
            <section aria-labelledby="judul-peta">
              <h2 id="judul-peta" className="mb-3 text-2xl">Lokasi Sekolah</h2>
              <iframe title={`Peta lokasi ${sekolah.nama}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${sekolah.nama} ${sekolah.daerah}`)}&output=embed`}
                loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
                className="min-h-96 w-full rounded-3xl border-0 shadow-lg" />
              <p className="mt-2 text-sm opacity-75">Titik peta mengikuti pencarian nama sekolah. Periksa kembali dan sesuaikan dengan alamat resmi.</p>
            </section>
          </div>
        )}

        {slug !== "ppdb" && slug !== "kontak" && (
          <p className="pt-2 text-center">
            <Tombol href="/ppdb" denyut>Info PPDB 2027</Tombol>
          </p>
        )}
      </div>
    </>
  );
}

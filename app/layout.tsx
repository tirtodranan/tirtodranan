import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header, Footer, Gerak } from "@/components/Kerangka";
import { sekolah } from "@/data/sekolah";

const judul = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-judul" });
const isi = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-isi" });
const deskripsi = `Website resmi ${sekolah.nama}, ${sekolah.daerah}.`;

export const metadata: Metadata = {
  metadataBase: new URL(sekolah.url),
  title: { default: sekolah.nama, template: `%s | ${sekolah.nama}` },
  description: deskripsi,
  openGraph: { title: sekolah.nama, description: deskripsi, locale: "id_ID", type: "website", images: [sekolah.fotoSekolah] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${judul.variable} ${isi.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.tema==='gelap')document.documentElement.classList.add('dark')}catch(e){}" }} />
        <Gerak><Header /><main>{children}</main><Footer /></Gerak>
      </body>
    </html>
  );
}

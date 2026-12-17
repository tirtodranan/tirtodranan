import { createHmac, timingSafeEqual } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import { cookies } from "next/headers";

const env = process.env;
const tanda = (s: string) => createHmac("sha256", env.SESSION_SECRET!).update(s).digest("hex");
const sama = (a: string, b: string) => timingSafeEqual(Buffer.from(tanda(a)), Buffer.from(tanda(b)));
const balas = (pesan: string, status = 200) => Response.json({ pesan }, { status });

async function masuk() {
  const [sampai, ttd] = ((await cookies()).get("admin")?.value ?? "").split(".");
  return Boolean(env.SESSION_SECRET && ttd && Number(sampai) > Date.now() && sama(ttd, tanda(sampai)));
}
// Di Vercel menyimpan ke GitHub; di komputer sendiri menyimpan ke file.
async function simpan(path: string, isi: Buffer) {
  if (!env.GITHUB_TOKEN) {
    if (env.VERCEL) throw new Error("Penyimpanan admin belum aktif: GITHUB_TOKEN belum diisi di Vercel. Hubungi pengelola website.");
    await mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
    return writeFile(path, isi);
  }
  const url = `https://api.github.com/repos/${env.GITHUB_REPO}/contents/${path}`;
  const headers = { Authorization: `Bearer ${env.GITHUB_TOKEN}` };
  const cabang = env.GITHUB_BRANCH || "main";
  const lama = await fetch(`${url}?ref=${cabang}`, { headers, cache: "no-store" });
  const sha = lama.ok ? (await lama.json()).sha : undefined;
  const r = await fetch(url, { method: "PUT", headers, body: JSON.stringify({ message: `Admin: ubah ${path}`, content: isi.toString("base64"), sha, branch: cabang }) });
  if (!r.ok) throw new Error(`GitHub menolak (${r.status})`);
}
export async function GET() {
  if (!(await masuk())) return balas("Silakan login", 401);
  if (!env.GITHUB_TOKEN) return Response.json(JSON.parse(await readFile("data/konten.json", "utf8")));
  const r = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/contents/data/konten.json?ref=${env.GITHUB_BRANCH || "main"}`,
    { headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: "application/vnd.github.raw+json" }, cache: "no-store" });
  return r.ok ? Response.json(await r.json()) : balas("Gagal membaca dari GitHub", 500);
}
export async function POST(req: Request) {
  try {
    if (req.headers.get("content-type")?.startsWith("multipart/")) {
      if (!(await masuk())) return balas("Silakan login", 401);
      const f = (await req.formData()).get("file") as File;
      const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[f.type];
      if (!ext || f.size > 3_000_000) return balas("Gunakan JPG, PNG, atau WebP maksimal 3 MB", 400);
      const nama = `${Date.now()}.${ext}`;
      await simpan(`public/uploads/${nama}`, Buffer.from(await f.arrayBuffer()));
      return Response.json({ path: `/uploads/${nama}` });
    }
    const b = await req.json();
    const toko = await cookies();
    if (b.aksi === "login") {
      if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return balas("Pengaturan admin belum diisi di server", 500);
      if (!(sama(String(b.user), env.ADMIN_USER || "admin") && sama(String(b.sandi), env.ADMIN_PASSWORD))) {
        await new Promise((r) => setTimeout(r, 1500));
        return balas("Username atau password salah", 401);
      }
      const sampai = String(Date.now() + 2 * 3600_000);
      toko.set("admin", `${sampai}.${tanda(sampai)}`, { httpOnly: true, sameSite: "strict", secure: env.NODE_ENV === "production", maxAge: 7200 });
      return balas("Berhasil masuk");
    }
    if (b.aksi === "keluar") { toko.delete("admin"); return balas("Keluar"); }
    if (!(await masuk())) return balas("Silakan login", 401);
    await simpan("data/konten.json", Buffer.from(JSON.stringify(b.konten, null, 2)));
    return balas("Tersimpan. Website diperbarui dalam 1 sampai 3 menit.");
  } catch (e) {
    return balas(e instanceof Error ? e.message : "Gagal", 500);
  }
}

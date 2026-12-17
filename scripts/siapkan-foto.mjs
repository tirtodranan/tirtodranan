// Foto hero disimpan sebagai teks base64 di repo GitHub (konektor hanya
// bisa push file teks); saat build, file ini mengembalikannya jadi JPG.
import { existsSync, readFileSync, writeFileSync } from "fs";
const tujuan = "public/foto-sekolah.jpg";
const sumber = "public/foto-sekolah.jpg.b64.txt";
if (!existsSync(tujuan) && existsSync(sumber)) {
  writeFileSync(tujuan, Buffer.from(readFileSync(sumber, "utf8").replace(/\s/g, ""), "base64"));
  console.log("foto-sekolah.jpg dibuat dari base64");
}

import type { MetadataRoute } from "next";
import { menu, sekolah } from "@/data/sekolah";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...menu.map(([h]) => h)].map((h) => ({ url: `${sekolah.url}/${h}` }));
}

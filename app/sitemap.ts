import type { MetadataRoute } from "next";
import { sekolah } from "@/data/sekolah";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: sekolah.url }];
}

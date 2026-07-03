import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tradekita.id";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/fitur",
    "/panduan",
    "/blog",
    "/harga",
    "/faq",
    "/hubungi-kami",
    "/kebijakan-privasi",
    "/syarat-ketentuan",
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/fitur" ? 0.9 : 0.7,
  }));
}

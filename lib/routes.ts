export const routes = {
  home: "/",
  features: "/fitur",
  guide: "/panduan",
  blog: "/blog",
  pricing: "/harga",
  faq: "/faq",
  privacy: "/kebijakan-privasi",
  terms: "/syarat-ketentuan",
  contact: "/hubungi-kami",
  app: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.tradekita.id",
  login: process.env.NEXT_PUBLIC_LOGIN_URL ?? "https://app.tradekita.id/login",
} as const;

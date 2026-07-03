import { routes } from "@/lib/routes";

export const navContent = {
  links: [
    { label: "Beranda", href: routes.home },
    { label: "Fitur", href: routes.features },
    { label: "Panduan", href: routes.guide },
    { label: "Harga", href: routes.pricing },
    { label: "Blog", href: routes.blog },
  ],
  cta: { label: "Mulai Sekarang", href: routes.app },
};

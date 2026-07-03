import type { Metadata } from "next";
import { legalContent } from "@/content/legal";
import { EditorialDocument } from "@/components/sections/shared/inner-page";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: legalContent.terms.description,
};

export default function TermsPage() {
  return <EditorialDocument {...legalContent.terms} />;
}

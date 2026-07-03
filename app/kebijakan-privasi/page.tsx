import type { Metadata } from "next";
import { legalContent } from "@/content/legal";
import { EditorialDocument } from "@/components/sections/shared/inner-page";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: legalContent.privacy.description,
};

export default function PrivacyPage() {
  return <EditorialDocument {...legalContent.privacy} />;
}

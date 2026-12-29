import type { Metadata } from "next";
import Document from "@/components/Document";
import { interfaceText } from "@/data/resume";

export const metadata: Metadata = { title: interfaceText.metadataTitle, description: interfaceText.metadataDescription };

export default function KoLayout({ children }: { children: React.ReactNode }) {
  return <Document language={interfaceText.htmlLanguage}>{children}</Document>;
}

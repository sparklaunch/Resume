import type { Metadata } from "next";
import Document from "@/components/Document";
import { ui } from "@/data/resume.en";

export const metadata: Metadata = { title: ui.metaTitle, description: ui.metaDescription };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <Document lang={ui.htmlLang}>{children}</Document>;
}

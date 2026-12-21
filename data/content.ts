import * as ko from "./resume";
import * as en from "./resume.en";

export type Lang = "ko" | "en";
export type Content = typeof ko;

// 언어 선택 메뉴에 나오는 순서대로
export const languages: { lang: Lang; href: string; label: string; hreflang: string }[] = [
  { lang: "ko", href: "/", label: "한국어", hreflang: "ko" },
  { lang: "en", href: "/en", label: "English (US)", hreflang: "en-US" },
];

const content: Record<Lang, Content> = { ko, en };

export function getContent(lang: Lang): Content {
  return content[lang];
}

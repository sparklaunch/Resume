import * as korean from "./resume";
import * as english from "./resume.en";

export type Language = "ko" | "en";
export type Content = typeof korean;

// 언어 선택 메뉴에 나오는 순서대로
export const languages: { language: Language; href: string; label: string; languageTag: string }[] = [
  { language: "ko", href: "/", label: "한국어", languageTag: "ko" },
  { language: "en", href: "/en", label: "English (US)", languageTag: "en-US" },
];

const content: Record<Language, Content> = { ko: korean, en: english };

export function getContent(language: Language): Content {
  return content[language];
}

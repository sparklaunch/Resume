# 김진욱 이력서 웹사이트 (Next.js)

## 실행
```bash
npm install
npm run dev      # http://localhost:3000
```

## 내용 고치기
- 한국어 페이지(`/`): `data/resume.ts`
- 영어 페이지(`/en`): `data/resume.en.ts`

두 파일은 같은 이름, 같은 모양으로 내보내야 합니다(한쪽에 항목을 추가하면 다른 쪽에도 추가).
헤더의 언어 선택 메뉴 목록은 `data/content.ts`의 `languages`에 있습니다.
사진은 `public/` 의 `profile-cutout.webp`(첫 화면), `profile-seated.webp`(중간), `profile-writing.webp`(마무리)를 바꾸면 됩니다.

## 배포
```bash
npm run build    # out/ 폴더에 정적 사이트 생성
```
- Vercel: 저장소를 연결하면 그대로 배포됩니다.
- GitHub Pages: 도메인 루트(`사용자이름.github.io` 저장소나 커스텀 도메인)에만 `out/` 폴더를 올리세요.
  저장소 이름 경로(`사용자이름.github.io/저장소이름`)는 지원하지 않습니다. `basePath`를 넣어도 사진과 언어 링크에는 붙지 않아 깨집니다.

## 구조
- `app/(ko)/`, `app/(en)/en/` 언어별 페이지와 레이아웃 (`<html lang>`이 언어마다 다름)
- `components/ResumePage.tsx` 두 언어가 함께 쓰는 페이지 본문
- `components/LanguageSwitch.tsx` 헤더의 언어 선택 메뉴
- `app/globals.css` 디자인 토큰과 스타일
- `components/CardFan.tsx` 히어로의 카드 팬
- `components/Essays.tsx` 자기소개서 탭 (클라이언트 컴포넌트)

# 김진욱 이력서 웹사이트 (Next.js)

## 실행
```bash
npm install
npm run dev      # http://localhost:3000
```

## 내용 고치기
글, 경력, 기술, 자격증, 근무 조건은 전부 `data/resume.ts` 한 파일에 있습니다.
사진은 `public/profile.jpg` 를 바꾸면 됩니다.

## 배포
```bash
npm run build    # out/ 폴더에 정적 사이트 생성
```
- Vercel: 저장소를 연결하면 그대로 배포됩니다.
- GitHub Pages: `out/` 폴더를 올리면 됩니다. (저장소 이름 경로로 올릴 때는 next.config.mjs에 basePath 추가)

## 구조
- `app/page.tsx` 페이지 전체 섹션
- `app/globals.css` 디자인 토큰과 스타일
- `components/CardFan.tsx` 히어로의 카드 팬
- `components/Essays.tsx` 자기소개서 탭 (클라이언트 컴포넌트)

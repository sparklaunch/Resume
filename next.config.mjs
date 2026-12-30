/** @type {import('next').NextConfig} */
const nextConfig = {
    // `npm run build` 하면 out/ 폴더에 정적 사이트가 만들어집니다 (GitHub Pages, Netlify, Vercel 어디든 배포 가능).
    output: "export",
    images: {unoptimized: true},
};
export default nextConfig;
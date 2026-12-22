# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary:** HR staff and hiring managers at Korean companies. They usually open the link from an application on a Korean job board (Saramin, JobKorea, Wanted) and skim it quickly, often on a desktop. Their job is to decide whether this candidate gets an interview.
- **English page (`/en`):** readers at global companies and English-speaking interviewers. It must be as complete as the Korean page, not a lighter courtesy version.

## Product Purpose
This is Jinwook Kim's personal resume website. It presents a full-stack developer who is looking for backend, frontend, web, or app developer roles (full-time, contract, freelance, or internship, anywhere in Seoul). Success means a recruiter quickly understands who he is and what he has built, and then emails him or opens his GitHub.

## Positioning
He is a developer who builds real products with AI in the loop. In InkSight, AI suggests Rorschach codes, the codes are rechecked against form-quality tables and rules, and a person confirms them. He is currently training in a full-stack program built around AI agents. Supporting evidence: he led his team projects by commit share (95 of 137, 146 of 189) across the frontend, the backend, and the AI server.

## Operating Context
- A recruiter skims the page while screening applicants. The likely next steps are emailing him (the main call to action) or opening GitHub.
- Static export (`next build` writes to `out/`), deployed to Vercel. Korean lives at `/` and English at `/en`, with a language switch in the header.

## Capabilities and Constraints
- Next.js 15 / React 19 / TypeScript, statically exported, with no backend.
- All page copy lives in `data/resume.ts` (Korean) and `data/resume.en.ts` (English). Both files must export the same names and shapes, so any new item goes into both.
- Sections: hero with card fan, projects (with screenshot galleries), career, skills, personal-statement essays (tabs), education, certifications and award, FAQ (working conditions), and the call to action.

## Brand Commitments
- Name: 김진욱 / Jinwook Kim. Role: full-stack developer.
- Core message: a developer who takes responsibility for his code. Values: responsibility, diligence, persistence, care, curiosity.
- Voice: plain, sincere, first person. It is modest and lets facts and numbers carry the argument.

## Evidence on Hand
- Photos: `public/profile-cutout.webp` (hero), `public/profile-seated.webp` (middle of the page), `public/profile-writing.webp` (closing section), `public/profile.jpg`.
- Project screenshots: `public/projects/` (El Camino, Gachi-itda, InkSight; three each).
- Commit counts come from each repository's git history, excluding merge commits.
- There are no testimonials, references, or employer quotes. Do not fabricate them.

## Product Principles
1. A recruiter scanning for 30 seconds should come away with the role, the AI-in-the-loop edge, and a way to contact him.
2. Every claim is backed by something real: a commit count, a repository, a screenshot, a date.
3. Korean and English are equal products, so neither one drifts from the other.
4. Contact is never more than one step away.

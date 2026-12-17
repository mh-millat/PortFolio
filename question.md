# Portfolio Discovery Questions

## 1. Workspace and implementation setup

1. The project root currently contains only an `images` folder. It does not contain an existing Next.js App Router project, package manifest, or source code. Should I create a new Next.js project at `C:\backend\PortFolio` from scratch?
2. Do you want to keep the exact project name, folder structure, and package setup, or may I choose the standard Next.js + TypeScript + Tailwind setup when implementation begins?
3. The reference images are concept screenshots with a dark navy/purple page, cyan accents, a programmer-style navigation bar, stats, project cards, experience, and contact sections. Should the final page use the screenshots as the exact visual specification, or should it be treated as a general layout reference for proportions and styling?
4. The desktop reference is a 1512 x 2688 image, the tablet reference is 1728 x 2304, and the mobile reference is 1512 x 2688. Are these intended breakpoint previews, or should I match a normal full-width browser layout with equivalent breakpoints rather than reproduce the visible tablet/phone mockup frame?

## 2. Design and visual assets

5. The references show a portrait photo of a man wearing glasses, but no separate portrait file is present in the workspace. Do you want to provide a real high-resolution portrait, or may I initially use the portrait only as a visual placeholder based on the reference?
6. Can I use the portrait visible in `dextop.jpeg`, `ipadtablet.jpeg`, and `mobile.jpeg` as the site's portrait asset if it is sufficiently licensed for use, or will you supply an original portrait with permission for public use?
7. The project cards show visual previews for JobPulse, ShopNest, and DevSync, but no separate project screenshot files are available. Should I recreate equivalent previews in code/CSS, or will you provide original product screenshots?
8. Should I match the reference's dark navy `#0c1633`-style background, blue-violet panels, cyan/green accents, and soft glow treatments exactly, or can I refine those colors into a cohesive implementation palette?
9. Do you have a preferred font, or may I use a fast-loading browser-friendly sans-serif and/or a self-hosted font such as Inter or Geist?
10. Are there any brand marks, logo assets, favicon, or social preview (`og:image`) artwork that you want included?

## 3. Portfolio content

11. Confirm whether the official public name should be **Millat Sarker Himel** or **MD. MILLAT SARKER HIMEL**. Which form should appear in the H1, logo, metadata, and schema?
12. Should the hero phrase remain: “Building High-Performance Full-Stack Web Applications”?
13. Confirm that the location should read **Dhaka, Bangladesh** and the displayed role is **Full-Stack / MERN Stack Developer**.
14. The desktop reference displays the following stats. Please confirm or replace them:
   - 14+ Projects Built
   - 1.5+ Years Exp
   - 300+ GitHub Commits
   - 100% API Uptime
15. Should the portfolio include only the three reference projects (`JobPulse`, `ShopNest`, and `DevSync`), or will you provide additional projects?
16. Please confirm or correct the project names, descriptions, technology stacks, live URLs, source URLs, and feature lists shown in the reference:
   - JobPulse — Full-Stack Job Platform
   - ShopNest — E-Commerce Engine
   - DevSync — Real-Time Collab Workspace
17. Please confirm the full JobPulse, ShopNest, and DevSync feature lists and whether the live/demo and GitHub links should be real and public.
18. The experience section shows:
   - Full-Stack Developer Intern — TechSolutions Ltd., Dhaka (2024–Present)
   - MERN Stack Bootcamp & Mentorship — Interactive Learning (2023–2024)
   - Freelance Web Developer — Self-Employed (2022–2023)

   Please confirm these employers, roles, dates, locations, and descriptions. Which details are public-safe to display?
19. The tech stack in the references includes React, Next.js, Node.js, Express, MongoDB, Mongoose, Tailwind CSS, Redux, Docker, Git, TypeScript, JavaScript, REST APIs, JWT Auth, Socket.io, GitHub, Postman, Vercel, and Render/Firebase. Should the final list include all of these, or should it be limited to verified skills?
20. Are there education, certifications, achievements, or downloadable PDF resume items that should be added beyond the reference layout?

## 4. Resume and contact details

21. A downloadable resume is visible in the reference, but no resume/PDF file is present. Will you provide a resume PDF and, if so, should it be stored in the repository or managed from the admin area?
22. The reference email is `hello@millatsarker.dev`, which may or may not be the live address. Please confirm the public email.
23. The phone number appears as the placeholder `+880 17XX-XXXXXX`. Confirm whether a real public phone number should be shown.
24. Confirm that `Dhaka, Bangladesh` is the public location.
25. Confirm the public GitHub, LinkedIn, X/Twitter, and any other professional profile URLs.
26. Should the contact form send email, use a backend/API provider, save submissions to a database, or only open the user's email client?
27. If submissions need email delivery, which provider should be used (for example Resend, SendGrid, or a Vercel serverless route)?

## 5. Admin and SEO workflow

28. Which authentication method do you prefer for protected admin access: NextAuth/Auth.js, Clerk, Supabase Auth, Firebase Auth, or another provider?
29. Which persistence provider should store projects, skills, experience, resume metadata, contact settings, and SEO records: local JSON/Markdown, Prisma + PostgreSQL, Supabase, MongoDB, or another provider?
30. Do you want the admin to be seeded with one fixed owner account, or will public registration and role management be supported?
31. Where should admin routes live, for example `/admin` and `/admin/seo`?
32. Should the admin workflow support drafts and publish/unpublish states, ordering, image uploads, and deletion with confirmation, or is simple add/edit/delete sufficient?
33. Which SEO fields should be manageable in the UI:
   - Meta title
   - Meta description
   - Keywords
   - Canonical URL
   - Open Graph title, description, and image
   - Twitter title, description, and image
   - Robots directives
   - JSON-LD custom data
   - Sitemap inclusion and priority

34. Do you want SEO configuration to be stored in the database and cached/revalidated, or in version-controlled structured data files?
35. Should project detail routes be included, or should project cards link only to external live and GitHub URLs?
36. If project detail routes are included, should SEO metadata and JSON-LD be generated per project from admin-managed fields?

## 6. Deployment, domain, analytics, and crawlability

37. What production domain or Vercel domain should be used for canonical URLs, sitemap URLs, Open Graph metadata, and structured data?
38. Will the production deployment use a custom domain, Vercel hosting only, or is the exact deployment target still undecided?
39. Should Google Search Console verification and Bing Webmaster verification be included through environment variables or metadata settings?
40. Do you have a preferred analytics/privacy provider: Vercel Analytics, Google Analytics, Plausible, Umami, or none?
41. Is there an existing sitemap, robots configuration, or SEO baseline to preserve?
42. Which social image dimensions and fallback image should be used if no page-specific Open Graph image is supplied?

## 7. Acceptance criteria

43. Which desktop, tablet, and mobile viewport widths should be used for acceptance testing?
44. Are there specific Lighthouse/Core Web Vitals targets to meet beyond strong performance and a mobile-friendly layout?
45. What is the preferred scope of animations: subtle hover, entrance, or scroll effects, or only hover/focus transitions?
46. Should the result preserve the reference's visible 3-card desktop project carousel-like layout or use a responsive grid with one, two, or three columns based on available width?
47. Is reduced-motion support and keyboard/accessibility testing required explicitly?
48. Should the menu use a dropdown sheet on mobile, or can I implement a compact accessible menu panel consistent with the reference?

## 8. Priorities

49. Please answer in this same `question.md` workflow by creating `answer.md` at `C:\backend\PortFolio\answer.md`.
50. Please mark which decisions are blocking implementation and which items can use safe defaults while you prepare assets or credentials.

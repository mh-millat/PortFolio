# Deployment Guide

## 1. Local setup

Requirements: Node.js 20 or newer and a MongoDB database.

```powershell
cd C:\backend\PortFolio
npm install
Copy-Item .env.example .env
```

Set at least `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH`.

Push the Prisma schema and seed the safe fallback data:

```powershell
npx prisma db push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`. The public site uses `src/data/seed.ts` when `DATABASE_URL` is unavailable or the database cannot be reached.

Generate a production password hash when needed:

```powershell
node -e "console.log(require('bcryptjs').hashSync('YOUR_PASSWORD', 12))"
```

Put the result in `ADMIN_PASSWORD_HASH` and leave `ADMIN_PASSWORD` empty.

## 2. Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repository in Vercel as a Next.js project.
3. Add the environment variables listed below under **Project Settings > Environment Variables**.
4. Set `DATABASE_URL` to the production MongoDB connection string.
5. Set `AUTH_SECRET` to a unique random value generated with `openssl rand -base64 32`.
6. Deploy. Vercel runs `prisma generate` through `postinstall` and `prisma generate && next build` through `vercel-build` where configured.
7. After the first successful deployment, copy the live `.vercel.app` URL and update `NEXT_PUBLIC_SITE_URL`.
8. Redeploy, then verify `/robots.txt`, `/sitemap.xml`, and `/opengraph-image`.

If MongoDB is not configured for the first deployment, the public site will still render seeded content. Database-backed admin writes will report that MongoDB is unavailable.

## 3. Google Search Console

1. Open Google Search Console and add the live `.vercel.app` URL as a domain or URL-prefix property.
2. Choose the HTML tag verification method. Copy only the verification token into `GOOGLE_SITE_VERIFICATION`, or enter it in `/admin/seo`.
3. Redeploy and complete verification.
4. Open **Sitemaps** and submit `https://YOUR-SITE.vercel.app/sitemap.xml`.
5. Use URL Inspection to request indexing for `/` and each `/projects/[slug]` route.
6. Bing verification is optional: add the Bing tag token to `BING_SITE_VERIFICATION` or `/admin/seo`.

## 4. Post-launch checklist

- Replace `millatsarkerhimel@example.com` with the real public email.
- Add the real LinkedIn URL and remove placeholder social links.
- Upload `/images/portrait.jpg` or update the portrait URL in `/admin/settings`.
- Add `public/resume.pdf` or set a real resume URL.
- Replace `#` project demo URLs and incomplete GitHub URLs in `/admin/projects`.
- Publish or hide projects through the admin featured/published controls.
- Confirm Vercel Analytics and contact email delivery.
- Share the live URL on GitHub and LinkedIn to establish backlinks.

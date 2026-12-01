# Paper to Value ITB

Campaign website for Group 3, WI1103 Introduction to Principles of Sustainability (ITB, Semester 1 2026/2027):
*From Waste Paper to Campus Value: Collecting and Sorting Used Academic Paper at ITB.*

Built with Next.js. Deploys to Vercel with zero config.

## Before going live
Edit `lib/site.js`:
- `PLEDGE_URL`: the Google Form pledge link
- `FEED_LINKS`: the three Instagram post links

## Edit content
- Main story page: `app/page.js`
- Journal posts (one per Instagram feed): `posts/*.md`

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Push to GitHub, then on vercel.com choose **Add New → Project**, import the repo, and click **Deploy**. Every push redeploys automatically.

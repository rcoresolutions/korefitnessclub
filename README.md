# Kore Fitness Club

React + Vite website.

## Run locally

    npm install
    npm run dev

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository on vercel.com (framework preset: Vite, build `npm run build`, output `dist`).
3. Click Deploy.

## Website address (SEO)

`sitemap.xml`, `robots.txt`, canonical links and social-share tags are generated at build time.
The address comes from `VITE_SITE_URL` (Vercel -> Project -> Settings -> Environment Variables).
If it is not set, Vercel's own production URL is used automatically.
When you connect a custom domain, set `VITE_SITE_URL=https://yourdomain.com` and redeploy.

## Content

Phone, email, address, trainers and plans: `src/data.js`.

## Gallery (photos + videos)

Put optimized `.webp` files (full size ~1600px and a thumbnail ~700px) in `public/gallery/`
and add an entry in `src/galleryData.js` (title, alt text, src, thumb, sizes).

Videos: put a short `.mp4` (H.264, ideally under 3 MB) in `public/gallery/videos/`, add a poster image
in `public/gallery/`, and add an entry with `type: "video"` and `duration` (seconds) in `src/galleryData.js`.

## Social links

Paste your Instagram and Facebook profile URLs in `src/social.js`. They show in the footer and are sent to Google as `sameAs`.

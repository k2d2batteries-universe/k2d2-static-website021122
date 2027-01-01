This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# K2D2-Static
Batteries and Motor pumps

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Google Maps auto-update (photos + reviews)

The site shows the photos, rating and reviews from the K2D2 Google Maps listing.

- **Without setup** it shows the saved record in `src/data/maps-snapshot.json` (+ photos in `public/maps/`).
- **Automatic updates:** add `GOOGLE_PLACES_API_KEY` (Google Cloud → enable *Places API (New)* → create + restrict a key) in
  Vercel → Project → Settings → Environment Variables, then redeploy. After that the page refreshes itself from Google
  every 6 hours: new photos, new reviews, new rating. If Google is unreachable it falls back to the saved record.
- Google's API returns at most **5 reviews** and **10 photos** per listing.
- **Save a permanent record** (downloads the photos + writes the JSON): `GOOGLE_PLACES_API_KEY=... npm run maps:refresh`.
- To remove a photo from the site, delete it from the Maps listing (or remove it from `maps-snapshot.json`).
- Server code: `src/lib/maps.js`. Sections: `src/ui/Gallery.jsx`, `src/ui/Reviews.jsx`. Copy `.env.local.example` to `.env.local` for local testing.

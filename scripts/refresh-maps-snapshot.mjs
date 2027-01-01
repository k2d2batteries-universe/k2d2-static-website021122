// Saves a permanent record of the live Google Maps listing:
//   - src/data/maps-snapshot.json  (rating, review count, reviews, photo list)
//   - public/maps/gmaps-N.jpg      (downloaded copies of the listing photos)
//
// Usage:  GOOGLE_PLACES_API_KEY=xxxx npm run maps:refresh
// (PowerShell:  $env:GOOGLE_PLACES_API_KEY="xxxx"; npm run maps:refresh)
import fs from "node:fs/promises";
import path from "node:path";

const key = process.env.GOOGLE_PLACES_API_KEY;
if (!key) {
  console.error("Set GOOGLE_PLACES_API_KEY first.");
  process.exit(1);
}

const API = "https://places.googleapis.com/v1";
const root = path.resolve(import.meta.dirname, "..");
const snapPath = path.join(root, "src/data/maps-snapshot.json");
const photoDir = path.join(root, "public/maps");

const snap = JSON.parse(await fs.readFile(snapPath, "utf8"));

let id = process.env.GOOGLE_PLACE_ID;
if (!id) {
  const r = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.id,places.displayName" },
    body: JSON.stringify({
      textQuery: "K2D2 Batteries and Motor pumps Kolambakkam Chengalpattu",
      locationBias: { circle: { center: { latitude: 12.6032579, longitude: 79.925187 }, radius: 500 } },
    }),
  });
  if (!r.ok) throw new Error(`searchText failed: ${r.status} ${await r.text()}`);
  id = (await r.json()).places?.[0]?.id;
  if (!id) throw new Error("Listing not found");
}
console.log("Place ID:", id);

const res = await fetch(`${API}/places/${id}`, {
  headers: {
    "X-Goog-Api-Key": key,
    "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews,photos,googleMapsUri",
  },
});
if (!res.ok) throw new Error(`place details failed: ${res.status} ${await res.text()}`);
const place = await res.json();

const reviews = (place.reviews || []).map((r) => ({
  author: r.authorAttribution?.displayName || "Google user",
  meta: "",
  rating: r.rating || 5,
  when: r.relativePublishTimeDescription || "",
  text: r.text?.text || r.originalText?.text || "",
  ownerReply: "",
})).filter((r) => r.text.trim());

await fs.mkdir(photoDir, { recursive: true });
const photos = [];
for (const [i, p] of (place.photos || []).slice(0, 10).entries()) {
  const m = await fetch(`${API}/${p.name}/media?maxWidthPx=1200&skipHttpRedirect=true&key=${encodeURIComponent(key)}`);
  if (!m.ok) continue;
  const { photoUri } = await m.json();
  const img = await fetch(photoUri);
  if (!img.ok) continue;
  const file = `gmaps-${i + 1}.jpg`;
  await fs.writeFile(path.join(photoDir, file), Buffer.from(await img.arrayBuffer()));
  photos.push({
    src: `/maps/${file}`,
    width: p.widthPx || 1200,
    height: p.heightPx || 800,
    alt: `K2D2 Batteries — photo ${i + 1} from Google Maps`,
    credit: p.authorAttributions?.[0]?.displayName || "Google Maps",
  });
}

const out = {
  ...snap,
  capturedAt: new Date().toISOString().slice(0, 10),
  rating: place.rating ?? snap.rating,
  reviewCount: place.userRatingCount ?? snap.reviewCount,
  reviews: reviews.length ? reviews : snap.reviews,
  photos: photos.length ? photos : snap.photos,
};
await fs.writeFile(snapPath, JSON.stringify(out, null, 2) + "\n");
console.log(`Saved ${out.reviews.length} reviews and ${photos.length} photos. Rating ${out.rating} (${out.reviewCount}).`);
console.log("Review the photos in public/maps/ before deploying.");

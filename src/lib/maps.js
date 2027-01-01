// Live Google Maps data for the K2D2 listing, via the official Places API (New).
//
//   GOOGLE_PLACES_API_KEY  (required for live data — keep it server-side only)
//   GOOGLE_PLACE_ID        (optional — looked up automatically if missing)
//
// Without a key, or if Google is unreachable, we fall back to the saved record in
// src/data/maps-snapshot.json, so the page always shows real data.
import snapshot from "../data/maps-snapshot.json";

const API = "https://places.googleapis.com/v1";
const LISTING = { lat: 12.6032579, lng: 79.925187 };
const SEARCH_TEXT = "K2D2 Batteries and Motor pumps Kolambakkam Chengalpattu";
const MAX_PHOTOS = 8;
const REVALIDATE_SECONDS = 60 * 60 * 6; // refresh at most every 6 hours

const FIELDS = [
  "displayName", "rating", "userRatingCount", "reviews", "photos",
  "googleMapsUri", "googleMapsLinks", "formattedAddress", "nationalPhoneNumber",
].join(",");

/** Pure mapper: Places API place object (+ resolved photo URLs) -> our shape. */
export function mapPlace(place, photoUrls = []) {
  const reviews = (place.reviews || []).map((r) => ({
    author: r.authorAttribution?.displayName || "Google user",
    authorUrl: r.authorAttribution?.uri || "",
    avatar: r.authorAttribution?.photoUri || "",
    meta: "",
    rating: r.rating || 5,
    when: r.relativePublishTimeDescription || "",
    text: r.text?.text || r.originalText?.text || "",
    ownerReply: "",
  })).filter((r) => r.text.trim());

  const photos = (place.photos || []).slice(0, MAX_PHOTOS).map((p, i) => ({
    src: photoUrls[i] || "",
    width: p.widthPx || 1200,
    height: p.heightPx || 800,
    alt: `K2D2 Batteries — photo ${i + 1} from Google Maps`,
    credit: p.authorAttributions?.[0]?.displayName || "Google Maps",
  })).filter((p) => p.src);

  const mapsUrl = place.googleMapsUri || snapshot.mapsUrl;
  return {
    source: "live",
    capturedAt: new Date().toISOString().slice(0, 10),
    name: place.displayName?.text || snapshot.name,
    category: snapshot.category,
    rating: place.rating ?? snapshot.rating,
    reviewCount: place.userRatingCount ?? snapshot.reviewCount,
    address: snapshot.address,
    phone: snapshot.phone,
    mapsUrl: snapshot.mapsUrl,
    reviewUrl: place.googleMapsLinks?.reviewsUri || mapsUrl,
    reviews,
    photos,
  };
}

async function resolvePlaceId(key) {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID;
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.displayName",
    },
    body: JSON.stringify({
      textQuery: SEARCH_TEXT,
      locationBias: { circle: { center: { latitude: LISTING.lat, longitude: LISTING.lng }, radius: 500 } },
    }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`searchText ${res.status}`);
  const data = await res.json();
  const hit = (data.places || []).find((p) => /k2d2/i.test(p.displayName?.text || "")) || data.places?.[0];
  if (!hit) throw new Error("place not found");
  return hit.id;
}

async function photoUrl(key, name) {
  const res = await fetch(
    `${API}/${name}/media?maxWidthPx=1200&skipHttpRedirect=true&key=${encodeURIComponent(key)}`,
    { next: { revalidate: REVALIDATE_SECONDS } }
  );
  if (!res.ok) return "";
  const data = await res.json();
  return data.photoUri || "";
}

async function fetchLive() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  const id = await resolvePlaceId(key);
  const res = await fetch(`${API}/places/${id}`, {
    headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`place details ${res.status}`);
  const place = await res.json();
  const photoUrls = await Promise.all(
    (place.photos || []).slice(0, MAX_PHOTOS).map((p) => photoUrl(key, p.name))
  );
  return mapPlace(place, photoUrls);
}

/** Live Maps data when available, otherwise the saved record. Never throws. */
export async function getMapsData() {
  try {
    const live = await fetchLive();
    if (live && (live.photos.length || live.reviews.length)) {
      // If Google returns no reviews/photos for some reason, keep the saved ones.
      return {
        ...live,
        reviews: live.reviews.length ? live.reviews : snapshot.reviews,
        photos: live.photos.length ? live.photos : snapshot.photos,
      };
    }
  } catch (err) {
    console.warn("[maps] live fetch failed, using saved record:", err.message);
  }
  return snapshot;
}

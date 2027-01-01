import HomePage from "@/src/ui/HomePage";
import { getMapsData } from "@/src/lib/maps";
import { buildMetadata } from "@/src/lib/seo";

// Rebuild this page in the background at most every 6 hours, so new Google Maps
// photos and reviews appear on the site by themselves.
export const revalidate = 21600;
export const metadata = buildMetadata("en");

export default async function Home() {
  const maps = await getMapsData();
  return <HomePage lang="en" maps={maps} />;
}

import HomePage from "@/src/ui/HomePage";
import { getMapsData } from "@/src/lib/maps";
import { buildMetadata } from "@/src/lib/seo";

// Tamil version of the home page (same facts, same Google Maps data).
export const revalidate = 21600;
export const metadata = buildMetadata("ta");

export default async function HomeTamil() {
  const maps = await getMapsData();
  return <HomePage lang="ta" maps={maps} />;
}

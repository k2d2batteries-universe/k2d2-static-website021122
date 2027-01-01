import SiteHeader from "@/src/ui/SiteHeader";
import Hero from "@/src/ui/Hero";
import Products from "@/src/ui/Products";
import Gallery from "@/src/ui/Gallery";
import Reviews from "@/src/ui/Reviews";
import Nearby from "@/src/ui/Nearby";
import Visit from "@/src/ui/Visit";
import Faq from "@/src/ui/Faq";
import SiteFooter from "@/src/ui/SiteFooter";
import { getMapsData } from "@/src/lib/maps";

// Rebuild this page in the background at most every 6 hours, so new Google Maps
// photos and reviews appear on the site by themselves.
export const revalidate = 21600;

export default async function Home() {
  const maps = await getMapsData();
  return (
    <>
      <SiteHeader />
      <main>
        <Hero maps={maps} />
        <Products />
        <Gallery maps={maps} />
        <Reviews maps={maps} />
        <Nearby />
        <Visit />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}

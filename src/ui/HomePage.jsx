import SiteHeader from "./SiteHeader";
import Hero from "./Hero";
import Products from "./Products";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Nearby from "./Nearby";
import Visit from "./Visit";
import Faq from "./Faq";
import SiteFooter from "./SiteFooter";
import { buildGraph } from "../lib/seo";
import { getCopy } from "../data/copy";

// The whole page for one language. `lang` on the wrapper tells browsers, screen
// readers and Google which language this part of the document is in.
export default function HomePage({ lang = "en", maps }) {
  const t = getCopy(lang);
  return (
    <div lang={t.htmlLang} className={`page page--${lang}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGraph(lang)) }} />
      <SiteHeader lang={lang} />
      <main>
        <Hero maps={maps} lang={lang} />
        <Products lang={lang} />
        <Gallery maps={maps} lang={lang} />
        <Reviews maps={maps} lang={lang} />
        <Nearby lang={lang} />
        <Visit lang={lang} />
        <Faq lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

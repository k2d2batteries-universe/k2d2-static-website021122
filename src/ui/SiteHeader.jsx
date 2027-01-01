import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "../data/business";
import { getCopy } from "../data/copy";
import { PhoneIcon } from "./Icons";

export default function SiteHeader({ lang = "en" }) {
  const t = getCopy(lang);
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <a href="#top" className="brand" aria-label={t.homeLabel}>
          <Image src="/logo.png" alt="" width={42} height={42} className="brand__logo" priority />
          <span>
            <span className="brand__name">K<b>2</b>D<b>2</b> Batteries</span>
            <span className="brand__sub">{t.brandSub}</span>
          </span>
        </a>
        <nav className="nav" aria-label={t.mainNav}>
          <a href="#products">{t.nav.products}</a>
          <a href="#photos">{t.nav.photos}</a>
          <a href="#reviews">{t.nav.reviews}</a>
          <a href="#nearby">{t.nav.nearby}</a>
          <a href="#visit">{t.nav.visit}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="hdr__end">
          {/* Language switch: a normal link so both versions are crawlable. */}
          <Link href={t.otherPath} hrefLang={t.switchLang === "ta" ? "ta-IN" : "en-IN"} lang={t.switchLang} title={t.switchTitle} className="langsw">
            {t.switchLabel}
          </Link>
          <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green btn--sm" aria-label={`${t.call} ${BUSINESS.phoneDisplay}`}>
            <PhoneIcon /> <span className="long">{BUSINESS.phoneDisplay}</span><span className="short">{t.call}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

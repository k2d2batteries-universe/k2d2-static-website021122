import Image from "next/image";
import Link from "next/link";
import { BUSINESS, whatsapp } from "../data/business";
import { getCopy } from "../data/copy";
import { PhoneIcon, ChatIcon, PinIcon } from "./Icons";
import Stars from "./Stars";

export default function Hero({ maps, lang = "en" }) {
  const t = getCopy(lang);
  const h = t.hero;
  const [a, em1, b, em2, c] = h.h1;
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero__grid">
          <div>
            <h1>
              {a}<em>{em1}</em>{b}<em>{em2}</em>{c}
            </h1>
            {/* Plain-language answer: what it is, where, when, how to reach us. */}
            <p className="hero__answer">
              {h.text1}
              <strong>{h.hours}</strong> {h.callWord}{" "}
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>.
            </p>
            <div className="actions">
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green"><PhoneIcon /> {t.call}</a>
              <a href={whatsapp(h.waMessage)} target="_blank" rel="noopener noreferrer" className="btn">
                <ChatIcon /> {t.whatsapp}
              </a>
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <PinIcon /> {t.directions}
              </a>
            </div>
            <p className="hero__other" lang={h.otherLangLine.lang}>
              {h.otherLangLine.text}
              <Link href={t.otherPath} hrefLang={t.switchLang === "ta" ? "ta-IN" : "en-IN"}>{h.otherLangLine.linkText}</Link>
            </p>
          </div>

          <figure className="hero__photo">
            <Image
              src="/maps/storefront.jpg" alt={h.photoAlt}
              width={1000} height={449} priority
              sizes="(max-width: 860px) 100vw, 400px"
            />
            <figcaption>{h.caption}</figcaption>
          </figure>
        </div>
      </section>

      <div className="facts">
        <div className="wrap facts__in">
          <div className="fact">
            <b>{maps.rating} <Stars value={maps.rating} label={h.starsLabel(maps.rating)} /></b>
            <span>{h.factRating(maps.reviewCount)}</span>
          </div>
          <div className="fact"><b>{h.factHoursTitle}</b><span>{h.factHoursText}</span></div>
          <div className="fact"><b>{h.factPlaceTitle}</b><span>{h.factPlaceText}</span></div>
        </div>
      </div>
    </>
  );
}

import Stars from "./Stars";
import { BUSINESS } from "../data/business";
import { getCopy } from "../data/copy";

// Reviews come from the Google Maps listing (live via the Places API when a key is
// set, otherwise the saved record). Shown exactly as customers wrote them: never
// translated or edited, so what visitors read is what Google has.
export default function Reviews({ maps, lang = "en" }) {
  const r18 = getCopy(lang).reviews;
  const live = maps.source === "live";
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <h2 className="h2">{r18.h2}</h2>
        <div className="rev">
          <div className="score">
            <b>{maps.rating}</b>
            <Stars value={maps.rating} label={r18.starsLabel(maps.rating)} />
            <p>{r18.count(maps.reviewCount)}</p>
            <a href={maps.reviewUrl || BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--sm">
              {r18.cta}
            </a>
          </div>
          <div className="rlist">
            {maps.reviews.map((r) => (
              <article className="rcard" key={`${r.author}-${r.text.slice(0, 12)}`} lang="en">
                <div className="rcard__top">
                  <span className="avatar" aria-hidden="true">
                    {r.avatar
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={r.avatar} alt="" referrerPolicy="no-referrer" loading="lazy" />
                      : r.author.trim().charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <div className="rcard__name">{r.author}</div>
                    <div className="rcard__meta">{[r.meta, live && r.when].filter(Boolean).join(" · ") || r18.fallbackMeta}</div>
                  </div>
                </div>
                <Stars value={r.rating} />
                <p className="rcard__text">{r.text}</p>
                {r.ownerReply && <div className="reply"><b>{r18.reply}</b>{r.ownerReply}</div>}
              </article>
            ))}
          </div>
        </div>
        {r18.note && <p className="note">{r18.note}</p>}
      </div>
    </section>
  );
}

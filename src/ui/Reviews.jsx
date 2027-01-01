import Stars from "./Stars";
import { BUSINESS } from "../data/business";

// Reviews come from the Google Maps listing (live via the Places API when a key is
// set, otherwise the saved record). Shown as written, nothing added.
export default function Reviews({ maps }) {
  const live = maps.source === "live";
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <h2 className="h2">Reviews on Google</h2>
        <div className="rev">
          <div className="score">
            <b>{maps.rating}</b>
            <Stars value={maps.rating} label={`Rated ${maps.rating} out of 5 on Google`} />
            <p>{maps.reviewCount} ratings on Google Maps</p>
            <a href={maps.reviewUrl || BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--sm">
              Read or write a review
            </a>
          </div>
          <div className="rlist">
            {maps.reviews.map((r) => (
              <article className="rcard" key={`${r.author}-${r.text.slice(0, 12)}`}>
                <div className="rcard__top">
                  <span className="avatar" aria-hidden="true">
                    {r.avatar
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={r.avatar} alt="" referrerPolicy="no-referrer" loading="lazy" />
                      : r.author.trim().charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <div className="rcard__name">{r.author}</div>
                    <div className="rcard__meta">{[r.meta, live && r.when].filter(Boolean).join(" · ") || "Google review"}</div>
                  </div>
                </div>
                <Stars value={r.rating} />
                <p className="rcard__text">{r.text}</p>
                {r.ownerReply && <div className="reply"><b>Reply from K2D2</b>{r.ownerReply}</div>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

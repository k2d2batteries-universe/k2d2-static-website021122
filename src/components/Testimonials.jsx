import styles from "./Testimonials.module.css";

// Real reviews live on the Google Business Profile — we link to them
// instead of showing made-up testimonials.
const GOOGLE_LISTING = "https://maps.google.com/?cid=17983127562110449131";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={`${styles.headRow} reveal`}>
        <div>
          <p className="section-label">Customer Reviews</p>
          <h2 className="section-title">See What Customers Say</h2>
        </div>
        <div className={styles.gBadge}>
          <span className={styles.gIcon}>G</span>
          <div>
            <span className={styles.gLabel}>On Google Maps</span>
          </div>
        </div>
      </div>
      <div className={styles.grid}>
        <article className={`${styles.card} reveal`}>
          <p className={styles.text}>
            Read real customer reviews, see photos of our shop and get
            directions on our Google Maps listing. Bought from us? Your review
            helps other families in Chengalpattu choose the right battery or
            water purifier.
          </p>
          <div className={styles.author}>
            <a
              href={GOOGLE_LISTING}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green"
              style={{ fontSize: "0.8rem", padding: "11px 20px" }}
            >
              ⭐ Read &amp; Write Reviews on Google
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

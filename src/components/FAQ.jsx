import styles from "./FAQ.module.css";
import { FAQ as ITEMS } from "../data/faq";

export default function FAQ() {
  return (
    <section className={styles.section} id="faq">
      <div className="reveal">
        <p className="section-label">Quick Answers</p>
        <h2 className="section-title">Frequently Asked Questions</h2>
      </div>
      <div className={styles.list}>
        {ITEMS.map((item) => (
          <details key={item.q} className={`${styles.item} reveal`}>
            <summary className={styles.q}>{item.q}</summary>
            <p className={styles.a}>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

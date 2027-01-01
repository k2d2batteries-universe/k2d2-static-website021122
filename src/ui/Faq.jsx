import { getCopy } from "../data/copy";

export default function Faq({ lang = "en" }) {
  const f = getCopy(lang).faq;
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <h2 className="h2">{f.h2}</h2>
        <div className="faq">
          {f.items.map((i) => (
            <details key={i.q}>
              <summary>{i.q}</summary>
              <p>{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { FAQ } from "../data/faq";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <h2 className="h2">Questions people ask</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

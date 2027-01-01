import Image from "next/image";
import { BUSINESS, whatsapp } from "../data/business";
import { getCopy } from "../data/copy";

// From the shop's own signboard: "Home Inverter | Lithium Batteries | Solar Systems |
// RO Water Purifier — Bike, Car, Auto, Heavy Vehicle Batteries Available".
// Order of importance: batteries and water purifiers, then solar, then pumps.
export default function Products({ lang = "en" }) {
  const p = getCopy(lang).products;
  const t = getCopy(lang);
  return (
    <section className="section" id="products">
      <div className="wrap">
        <h2 className="h2">{p.h2}</h2>
        <p className="lede">{p.lede}</p>

        <div className="plist">
          <article className="pcard">
            <Image
              src="/maps/interior-shelves.jpg" alt={p.batteries.alt}
              width={720} height={1600} style={{ objectPosition: "50% 62%" }} sizes="(max-width: 760px) 100vw, 520px"
            />
            <div className="pcard__body">
              <h3>{p.batteries.h3}</h3>
              <ul>{p.batteries.tags.map((c) => <li key={c}>{c}</li>)}</ul>
              <p>{p.batteries.text}</p>
              <div className="pcard__cta">
                <a href={whatsapp(p.batteries.msg)} target="_blank" rel="noopener noreferrer" className="btn btn--green btn--sm">{p.batteries.cta}</a>
              </div>
            </div>
          </article>

          <article className="pcard">
            <Image
              src="/maps/interior-stock.jpg" alt={p.purifiers.alt}
              width={800} height={1782} style={{ objectPosition: "50% 33%" }} sizes="(max-width: 760px) 100vw, 520px"
            />
            <div className="pcard__body">
              <h3>{p.purifiers.h3}</h3>
              <ul>{p.purifiers.tags.map((c) => <li key={c}>{c}</li>)}</ul>
              <p>{p.purifiers.text}</p>
              <div className="pcard__cta">
                <a href={whatsapp(p.purifiers.msg)} target="_blank" rel="noopener noreferrer" className="btn btn--green btn--sm">{p.purifiers.cta}</a>
              </div>
            </div>
          </article>
        </div>

        <div className="plist plist--minor">
          <article className="pcard">
            <div className="pcard__body">
              <h3>{p.solar.h3}</h3>
              <p>{p.solar.text}</p>
              <div className="pcard__cta">
                <a href={whatsapp(p.solar.msg)} target="_blank" rel="noopener noreferrer" className="btn btn--sm">{p.solar.cta}</a>
              </div>
            </div>
          </article>
          <article className="pcard">
            <div className="pcard__body">
              <h3>{p.pumps.h3}</h3>
              <p>{p.pumps.text}</p>
              <div className="pcard__cta"><a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--sm">{p.pumps.cta}</a></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

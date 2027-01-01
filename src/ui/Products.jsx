import Image from "next/image";
import { whatsapp } from "../data/business";

// From the shop's own signboard: "Home Inverter | Lithium Batteries | Solar Systems |
// RO Water Purifier — Bike, Car, Auto, Heavy Vehicle Batteries Available".
// Order of importance: batteries and water purifiers, then solar, then pumps.
export default function Products() {
  return (
    <section className="section" id="products">
      <div className="wrap">
        <h2 className="h2">Products</h2>
        <p className="lede">
          Tell us your vehicle or inverter model, or where your water comes from, and we will
          tell you what fits.
        </p>

        <div className="plist">
          <article className="pcard">
            <Image
              src="/maps/interior-shelves.jpg" alt="Exide and Amaron batteries on the shelves at K2D2"
              width={720} height={1600} style={{ objectPosition: "50% 62%" }} sizes="(max-width: 760px) 100vw, 520px"
            />
            <div className="pcard__body">
              <h3>Batteries</h3>
              <ul>
                {["Car", "Bike", "Auto", "Heavy vehicle", "Home inverter", "Lithium"].map((c) => <li key={c}>{c}</li>)}
              </ul>
              <p>Exide, Amaron and Microtek are on our shelves. Bring the old battery or send us a photo of it.</p>
              <div className="pcard__cta">
                <a href={whatsapp("Hi K2D2, I need a battery. My vehicle / inverter model is: ")}
                   target="_blank" rel="noopener noreferrer" className="btn btn--green btn--sm">Ask about a battery</a>
              </div>
            </div>
          </article>

          <article className="pcard">
            <Image
              src="/maps/interior-stock.jpg" alt="RO water purifier boxes (Dolphin, Aqua Sonnet) on a shelf at K2D2"
              width={800} height={1782} style={{ objectPosition: "50% 33%" }} sizes="(max-width: 760px) 100vw, 520px"
            />
            <div className="pcard__body">
              <h3>RO water purifiers</h3>
              <ul>{["RO", "Dolphin", "Aqua Sonnet"].map((c) => <li key={c}>{c}</li>)}</ul>
              <p>Purifiers are on display in the shop. Tell us if your water is from a borewell, a tank or a supply line.</p>
              <div className="pcard__cta">
                <a href={whatsapp("Hi K2D2, I want to buy an RO water purifier. My water source is: ")}
                   target="_blank" rel="noopener noreferrer" className="btn btn--green btn--sm">Ask about a purifier</a>
              </div>
            </div>
          </article>
        </div>

        <div className="plist plist--minor">
          <article className="pcard">
            <div className="pcard__body">
              <h3>Solar systems</h3>
              <p>Solar systems for homes. Call or message us with what you want to run on it.</p>
              <div className="pcard__cta">
                <a href={whatsapp("Hi K2D2, I want to know about solar systems for my home.")}
                   target="_blank" rel="noopener noreferrer" className="btn btn--sm">Ask about solar</a>
              </div>
            </div>
          </article>
          <article className="pcard">
            <div className="pcard__body">
              <h3>Water motor pumps</h3>
              <p>Call to check which pumps are in stock.</p>
              <div className="pcard__cta"><a href="tel:+917200025072" className="btn btn--sm">Call</a></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

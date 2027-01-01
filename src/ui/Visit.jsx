import { BUSINESS } from "../data/business";
import { PhoneIcon, PinIcon } from "./Icons";

export default function Visit() {
  return (
    <section className="section" id="visit">
      <div className="wrap">
        <h2 className="h2">Visit the shop</h2>
        <div className="visit">
          <div className="info">
            <dl style={{ display: "grid", gap: 14 }}>
              <div>
                <dt>Address</dt>
                <dd>{BUSINESS.addressLines.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</dd>
              </div>
              <div><dt>Open</dt><dd>{BUSINESS.hoursLong}</dd></div>
              <div><dt>Phone and WhatsApp</dt><dd><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></dd></div>
            </dl>
            <div className="actions">
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--green"><PinIcon /> Directions</a>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn"><PhoneIcon /> Call</a>
            </div>
          </div>
          <div className="mapbox">
            <iframe src={BUSINESS.mapsEmbed} title="K2D2 Batteries on Google Maps" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  );
}

import { BUSINESS } from "../data/business";
import { getCopy } from "../data/copy";
import { PhoneIcon, PinIcon } from "./Icons";

export default function Visit({ lang = "en" }) {
  const t = getCopy(lang);
  const v = t.visit;
  return (
    <section className="section" id="visit">
      <div className="wrap">
        <h2 className="h2">{v.h2}</h2>
        <div className="visit">
          <div className="info">
            <dl style={{ display: "grid", gap: 14 }}>
              <div>
                <dt>{v.address}</dt>
                <dd>{v.addressLines.map((l) => <span key={l} style={{ display: "block" }}>{l}</span>)}</dd>
              </div>
              <div><dt>{v.open}</dt><dd>{v.hoursLong}</dd></div>
              <div><dt>{v.phone}</dt><dd><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></dd></div>
              <div><dt>{v.email}</dt><dd><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></dd></div>
            </dl>
            <div className="actions">
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--green"><PinIcon /> {t.directions}</a>
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn"><PhoneIcon /> {t.call}</a>
            </div>
          </div>
          <div className="mapbox">
            <iframe src={BUSINESS.mapsEmbed} title={v.mapTitle} loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  );
}

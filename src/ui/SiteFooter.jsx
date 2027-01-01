import { BUSINESS, whatsapp } from "../data/business";
import { getCopy } from "../data/copy";
import { PhoneIcon, ChatIcon, PinIcon } from "./Icons";

export default function SiteFooter({ lang = "en" }) {
  const t = getCopy(lang);
  const f = t.footer;
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr__grid">
            <div>
              <h3>K2D2 Batteries</h3>
              <p>{f.about}</p>
            </div>
            <div>
              <h3>{f.addressH}</h3>
              <ul>
                {t.visit.addressLines.map((l) => <li key={l}>{l}</li>)}
                <li>{f.openLine(BUSINESS.hours)}</li>
              </ul>
            </div>
            <div>
              <h3>{f.contactH}</h3>
              <ul>
                <li><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></li>
                <li><a href={whatsapp(f.waMsg)} target="_blank" rel="noopener noreferrer">{f.waLabel}</a></li>
                <li><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
                <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">{f.mapsLabel}</a></li>
              </ul>
            </div>
          </div>
          <div className="ftr__bottom">
            <span>{f.copyright}</span>
            <span>{f.credit}</span>
          </div>
        </div>
      </footer>

      <nav className="bar" aria-label={t.quickActions}>
        <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green"><PhoneIcon /> {t.call}</a>
        <a href={whatsapp(t.hero.waMessage)} target="_blank" rel="noopener noreferrer" className="btn"><ChatIcon /> {t.whatsapp}</a>
        <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn"><PinIcon /> {t.directions}</a>
      </nav>
    </>
  );
}

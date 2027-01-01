import { BUSINESS, whatsapp } from "../data/business";
import { PhoneIcon, ChatIcon, PinIcon } from "./Icons";

export default function SiteFooter() {
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr__grid">
            <div>
              <h3>K2D2 Batteries</h3>
              <p>Batteries, RO water purifiers, solar systems and motor pumps in Kolambakkam, Chengalpattu.</p>
            </div>
            <div>
              <h3>Address</h3>
              <ul>
                {BUSINESS.addressLines.map((l) => <li key={l}>{l}</li>)}
                <li>Open every day, {BUSINESS.hours}</li>
              </ul>
            </div>
            <div>
              <h3>Contact</h3>
              <ul>
                <li><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></li>
                <li><a href={whatsapp("Hi K2D2")} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
                <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">Google Maps listing</a></li>
              </ul>
            </div>
          </div>
          <div className="ftr__bottom">
            <span>© 2027 K2D2 Batteries &amp; Motor Pumps, Chengalpattu 603308. All rights reserved.</span>
            <span>Reviews and photos are from our Google Maps listing.</span>
          </div>
        </div>
      </footer>

      <nav className="bar" aria-label="Quick actions">
        <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green"><PhoneIcon /> Call</a>
        <a href={whatsapp("Hi K2D2, I need help with a battery or water purifier.")} target="_blank" rel="noopener noreferrer" className="btn"><ChatIcon /> WhatsApp</a>
        <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn"><PinIcon /> Directions</a>
      </nav>
    </>
  );
}

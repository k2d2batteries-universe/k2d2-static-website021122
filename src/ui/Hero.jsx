import Image from "next/image";
import { BUSINESS, whatsapp } from "../data/business";
import { PhoneIcon, ChatIcon, PinIcon } from "./Icons";
import Stars from "./Stars";

export default function Hero({ maps }) {
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero__grid">
          <div>
            <h1>
              <em>Battery</em> and <em>water purifier</em> shop in Kolambakkam, near Padalam and Madurantakam
            </h1>
            {/* Plain-language answer: what it is, where, when, how to reach us. */}
            <p className="hero__answer">
              K2D2 Batteries is a shop at Plot No. 13, Anand Nagar Phase II, Kolambakkam,
              Palayanur (Chengalpattu district, 603308), 3 km from Padalam and 13 km from Madurantakam. We sell car, bike, auto and heavy-vehicle
              batteries, home inverters, lithium batteries, RO water purifiers, solar systems
              and water motor pumps. <strong>Open every day, 8 AM to 8 PM.</strong> Call{" "}
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>.
            </p>
            <div className="actions">
              <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn--green"><PhoneIcon /> Call</a>
              <a
                href={whatsapp("Hi K2D2, I need help with a battery or water purifier.")}
                target="_blank" rel="noopener noreferrer" className="btn"
              >
                <ChatIcon /> WhatsApp
              </a>
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <PinIcon /> Directions
              </a>
            </div>
          </div>

          <figure className="hero__photo">
            <Image
              src="/maps/storefront.jpg"
              alt="K2D2 Batteries shop front in Kolambakkam"
              width={1000} height={449} priority
              sizes="(max-width: 860px) 100vw, 400px"
            />
            <figcaption>Our shop in Kolambakkam</figcaption>
          </figure>
        </div>
      </section>

      <div className="facts">
        <div className="wrap facts__in">
          <div className="fact">
            <b>{maps.rating} <Stars value={maps.rating} label={`Rated ${maps.rating} out of 5`} /></b>
            <span>{maps.reviewCount} ratings on Google Maps</span>
          </div>
          <div className="fact"><b>8 AM – 8 PM</b><span>Open every day of the week</span></div>
          <div className="fact"><b>Kolambakkam</b><span>About 15 km by road from Chengalpattu town</span></div>
        </div>
      </div>
    </>
  );
}

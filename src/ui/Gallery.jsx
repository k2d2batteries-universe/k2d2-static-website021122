import Image from "next/image";
import { BUSINESS } from "../data/business";
import { getCopy } from "../data/copy";

// Photos come from the Google Maps listing (live via the Places API when a key is
// set, otherwise the saved record). Upload on Maps and it shows up here.
export default function Gallery({ maps, lang = "en" }) {
  const g = getCopy(lang).gallery;
  const photos = maps.photos || [];
  if (!photos.length) return null;
  return (
    <section className="section" id="photos">
      <div className="wrap">
        <h2 className="h2">{g.h2}</h2>
        <div className="photos">
          {photos.map((p) => (
            <figure key={p.src}>
              <Image src={p.src} alt={p.alt} width={480} height={360} sizes="(max-width: 760px) 50vw, 250px" />
            </figure>
          ))}
        </div>
        <p className="note">
          {g.before}<a href={maps.mapsUrl || BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">{g.link}</a>{g.after}
        </p>
      </div>
    </section>
  );
}

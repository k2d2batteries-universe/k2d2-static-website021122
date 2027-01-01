import nearby from "../data/nearby.json";
import { getCopy } from "../data/copy";

// Factual distances (by road) from the shop to nearby towns — helps people who search
// "battery shop near <town>" or "water purifier near me" see where we are.
export default function Nearby({ lang = "en" }) {
  const n = getCopy(lang).nearby;
  return (
    <section className="section" id="nearby">
      <div className="wrap">
        <h2 className="h2">{n.h2}</h2>
        <p className="lede">{n.lede}</p>
        <div className="near">
          <table>
            <caption className="sr-only" style={{ position: "absolute", left: -9999 }}>{n.caption}</caption>
            <thead><tr><th>{n.thTown}</th><th>{n.thDist}</th></tr></thead>
            <tbody>
              {nearby.places.map((p) => (
                <tr key={p.name}>
                  {/* Tamil page shows the English name too, because people search both ways. */}
                  <td>{lang === "ta" ? <>{p.ta} <span className="en-name" lang="en">({p.name})</span></> : p.name}</td>
                  <td>{p.km} {n.km}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

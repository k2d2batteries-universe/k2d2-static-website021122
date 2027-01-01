import nearby from "../data/nearby.json";

// Factual distances (by road) from the shop to nearby towns — helps people who search
// "battery shop near <town>" or "water purifier near me" see where we are.
export default function Nearby() {
  return (
    <section className="section" id="nearby">
      <div className="wrap">
        <h2 className="h2">How far we are from nearby towns</h2>
        <p className="lede">
          The shop is in Kolambakkam, Chengalpattu district. Distances are by road, rounded to the nearest kilometre.
        </p>
        <div className="near">
          <table>
            <caption className="sr-only" style={{ position: "absolute", left: -9999 }}>Road distance from K2D2 Batteries to nearby towns</caption>
            <thead><tr><th>Town</th><th>Distance from the shop</th></tr></thead>
            <tbody>
              {nearby.places.map((p) => (
                <tr key={p.name}><td>{p.name}</td><td>{p.km} km</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

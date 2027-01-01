export default function Stars({ value = 5, label }) {
  const full = Math.round(value);
  return (
    <span className="stars" role="img" aria-label={label || `${value} out of 5 stars`}>
      {"★".repeat(full)}
      <span className="off">{"★".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

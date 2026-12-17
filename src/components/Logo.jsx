export default function Logo({ stacked = false }) {
  return (
    <svg className="brand-mark" viewBox={stacked ? "0 0 64 80" : "0 0 124 40"} aria-hidden="true">
      <use className="brand-computer" href="/logo.svg#computer" transform={stacked ? "translate(8 0) scale(1.2)" : undefined} />
      <g fill="currentColor" transform={stacked ? "translate(-44 46) scale(1 .9)" : undefined}>
        <use className="brand-a" href="/logo.svg#initial-a" />
        <use className="brand-s" href="/logo.svg#initial-s" />
      </g>
      {!stacked && <use href="/logo.svg#cursor" className="brand-cursor" />}
    </svg>
  );
}

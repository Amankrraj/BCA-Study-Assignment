// BCA Study Assignment logo, redrawn as a vector from Aman's picture.
// The dark parts use `currentColor`; the blue parts use `--brand`.
const LEAVES = [
  [46, 154, -58],
  [38, 146, -63],
  [30, 137, -67],
  [23, 127, -72],
  [18, 116, -78],
  [15, 104, -84],
  [14, 92, -90],
  [15, 80, -97],
  [18, 69, -104],
  [23, 60, -112],
];

function Laurel({ side }) {
  const mirror = (x) => (side === 1 ? x : 240 - x);
  const stem = side === 1
    ? 'M48 162 C30 154 18 138 13 118 C10 100 12 82 20 64'
    : 'M192 162 C210 154 222 138 227 118 C230 100 228 82 220 64';
  return (
    <g>
      <path d={stem} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {LEAVES.map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 0 C5 -3 5 -10 0 -15 C-5 -10 -5 -3 0 0 Z"
          fill="currentColor"
          transform={`translate(${mirror(x)} ${y}) rotate(${side === 1 ? r : -r})`}
        />
      ))}
    </g>
  );
}

export default function Logo({ size = 36, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * (190 / 240)}
      viewBox="0 0 240 190"
      role="img"
      aria-label="BCA Study Assignment"
      style={{ fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif" }}
    >
      <Laurel side={1} />
      <Laurel side={-1} />

      {/* Graduation cap */}
      <path d="M92 40 C104 50 136 50 148 40 L148 56 C138 66 102 66 92 56 Z" fill="currentColor" />
      <path d="M120 8 L176 30 L120 52 L64 30 Z" fill="currentColor" />
      <path d="M120 8 L176 30 L160 36 L120 20 Z" fill="var(--brand)" />
      <path d="M168 34 C176 42 176 48 170 54" fill="none" stroke="var(--brand)" strokeWidth="4" strokeLinecap="round" />
      <path d="M166 54 L176 54 L179 72 L163 72 Z" fill="var(--brand)" />
      <circle cx="171" cy="54" r="4.5" fill="var(--brand)" />

      {/* Open book */}
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M120 84 C104 74 86 68 62 70 L54 62 C82 59 104 63 120 75 Z" />
        <path d="M120 84 C136 74 154 68 178 70 L186 62 C158 59 136 63 120 75 Z" />
        <path d="M120 75 L120 84" />
      </g>
      <g fill="none" stroke="var(--brand)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M120 89 C102 81 82 77 58 79" />
        <path d="M120 89 C138 81 158 77 182 79" />
      </g>

      {/* BCA with blue swoosh */}
      <path d="M62 140 C118 135 168 112 204 64" fill="none" stroke="var(--brand)" strokeWidth="7" strokeLinecap="round" />
      <path d="M112 130 C148 125 178 104 196 80" fill="none" stroke="var(--brand)" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      <text x="120" y="133" textAnchor="middle" fontSize="55" fontWeight="900" letterSpacing="1.5" fill="currentColor">BCA</text>

      {/* STUDY */}
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        <path d="M40 155 L76 155" />
        <path d="M164 155 L200 155" />
      </g>
      <text x="120" y="161" textAnchor="middle" fontSize="17" fontWeight="800" letterSpacing="5" fill="currentColor">STUDY</text>

      {/* ASSIGNMENT pill */}
      <rect x="42" y="167" width="156" height="21" rx="10.5" fill="currentColor" stroke="var(--brand)" strokeWidth="1.6" />
      <text x="120" y="181.5" textAnchor="middle" fontSize="10.5" fontWeight="800" letterSpacing="2.2" fill="var(--bg)">ASSIGNMENT</text>
    </svg>
  );
}

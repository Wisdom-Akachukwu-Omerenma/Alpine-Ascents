/**
 * AlpineLogo.jsx — Brand Logo SVG Component
 * 
 * Renders the Alpine Ascents mountain logo as an inline SVG.
 * Uses the site's color palette directly, ensuring seamless
 * integration with both dark (navbar/footer) and light backgrounds.
 * 
 * Props:
 *   - size: width/height of the SVG (default: 36)
 *   - className: optional CSS class for additional styling
 *   - light: if true, renders in white/gold for dark backgrounds (default)
 *            if false, renders in navy/gold for light backgrounds
 */

export default function AlpineLogo({ size = 36, className = '', light = true }) {
  // Colours that match the site palette
  const navy = light ? '#ffffff' : '#0f2240';
  const gold = '#c9a96e';
  const snow = light ? '#ffffff' : '#f8f6f1';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 90"
      width={size}
      height={size * 0.75}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Gold outline glow for depth */}
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dbb778" />
          <stop offset="50%" stopColor={gold} />
          <stop offset="100%" stopColor="#b8923e" />
        </linearGradient>
        <filter id="logoGlow">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor={gold} floodOpacity="0.3" />
        </filter>
      </defs>

      {/* ─── Left peak (taller, background) ─── */}
      <polygon
        points="45,12 8,82 82,82"
        fill={navy}
        opacity="0.95"
      />
      {/* Left peak gold accent line */}
      <polyline
        points="20,65 35,42 45,52 50,42 55,50"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left peak snow cap */}
      <polygon
        points="45,12 39,26 43,22 48,28 51,20"
        fill={snow}
        opacity="0.9"
      />

      {/* ─── Right peak (shorter, foreground) ─── */}
      <polygon
        points="78,28 42,82 114,82"
        fill={navy}
      />
      {/* Right peak gold accent line */}
      <polyline
        points="55,65 65,48 72,55 78,44 84,52 95,62"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right peak snow cap */}
      <polygon
        points="78,28 73,39 76,36 80,42 83,34"
        fill={snow}
        opacity="0.9"
      />

      {/* Subtle base line for grounding */}
      <line
        x1="5" y1="82" x2="117" y2="82"
        stroke="url(#goldGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

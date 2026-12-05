export default function ConsoleArt() {
  return <svg viewBox="0 0 340 280" fill="none" aria-hidden="true" className="screen-art">
    <defs>
      <pattern id="matrix" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M18 0H0v18" stroke="#c7f89e" strokeOpacity=".21" strokeWidth=".6"/>
      </pattern>
    </defs>
    <rect x="21" y="22" width="297" height="228" rx="8" fill="url(#matrix)" stroke="#a5d389" strokeOpacity=".24"/>
    <g stroke="#c7f89e" strokeOpacity=".4" strokeDasharray="3 5"><path d="M36 136h272M168 31v208"/></g>
    <g transform="translate(170 135)">
      <ellipse rx="104" ry="37" transform="rotate(-29)" stroke="#b9f285" strokeOpacity=".8"/>
      <ellipse rx="104" ry="43" transform="rotate(38)" stroke="#b9f285" strokeOpacity=".44"/>
      <g className="screen-orbit">
        <circle cx="82" cy="-44" r="6" fill="#e2ffb9"/>
        <circle cx="82" cy="-44" r="11" stroke="#e2ffb9" strokeOpacity=".6"/>
      </g>
      <path d="M0-54 48-28v54L0 53l-48-27v-54L0-54Z" fill="#172e23" stroke="#d6fcae" strokeWidth="1.45"/>
      <path d="m-48-28 48 28 48-28M0 0v53m-48-27 48-28 48 28M0-54V0" stroke="#9cc983" strokeOpacity=".52"/>
      <path d="M0-33 28-17v34L0 34l-28-17v-34L0-33Z" stroke="#aff287" strokeDasharray="3 3"/>
      <circle r="4" fill="#efffce"/>
    </g>
    <g stroke="#d4fbb2" strokeOpacity=".6"><path d="M32 45V33h12m252 0h12v12M32 227v12h12m252 0h12v-12"/><path d="M45 218h34m-34 6h20m212-175h18m-12 6h12"/></g>
    <text x="22" y="267" fill="#c5dfa9" fontSize="9" fontFamily="monospace" letterSpacing="1.3">EDGE / CLOUD / AGENTS</text>
    <text x="317" y="267" fill="#b6d49a" fontSize="9" textAnchor="end" fontFamily="monospace">BJ–01</text>
  </svg>;
}
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

const contours = Array.from({ length: 16 }, (_, ring) => {
  const radius = 35 + ring * 10;
  return Array.from({ length: 73 }, (_, point) => {
    const angle = point / 72 * Math.PI * 2;
    const ripple = 1 + .18 * Math.cos(3 * angle + .1 * ring) + .08 * Math.sin(5 * angle - .2 * ring);
    const x = 252 + radius * ripple * Math.cos(angle) + 15 * Math.sin(.31 * ring);
    const y = 199 + radius * .77 * ripple * Math.sin(angle);
    return (point ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
  }).join(" ") + " Z";
});

export default function ResearchPlate() {
  return <figure className="research-plate">
    <div className="plate-art">
      <svg viewBox="0 0 500 390" fill="none" aria-hidden="true">
        <defs>
          <pattern id="plate-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0v25" stroke="#9285c8" strokeOpacity=".2" strokeWidth=".6"/></pattern>
          <radialGradient id="plate-glow"><stop stopColor="#5442ac" stopOpacity=".54"/><stop offset="1" stopColor="#1d1741" stopOpacity="0"/></radialGradient>
          <linearGradient id="plate-lines" x1="58" y1="303" x2="429" y2="79" gradientUnits="userSpaceOnUse"><stop stopColor="#7965df"/><stop offset=".51" stopColor="#b7a5ff"/><stop offset="1" stopColor="#ede4ff"/></linearGradient>
        </defs>
        <path fill="url(#plate-grid)" d="M0 0h500v390H0z"/>
        <ellipse cx="250" cy="195" rx="237" ry="178" fill="url(#plate-glow)"/>
        <g stroke="#b9a9f3" strokeOpacity=".4" strokeDasharray="3 6"><path d="M36 199h428M252 44v310"/></g>
        {contours.map((path, index) => <path key={path} d={path} stroke="url(#plate-lines)" strokeWidth="1" opacity={.86 - index * .031}/>)}
        <path d="M112 269c56 1 77-95 139-80s107 30 144-56" stroke="#ddf1a8" strokeWidth="1.35" strokeDasharray="3 4"/>
        <g fill="#ddf1a8"><circle cx="112" cy="269" r="3"/><circle cx="251" cy="189" r="4"/><circle cx="395" cy="133" r="3"/></g>
        <g stroke="#b8a9f3" opacity=".5"><path d="M17 31V17h14m438 0h14v14M17 359v14h14m438 0h14v-14"/><circle cx="251" cy="189" r="10"/></g>
      </svg>
      <span className="plate-marker">SIMULATED STATE SPACE</span>
      <span className="plate-axis">X / Y</span>
    </div>
    <figcaption><span>Field notes from AI systems engineering</span><Link href="#builds" aria-label="Jump to selected projects"><ArrowDownRight size={18}/></Link></figcaption>
  </figure>;
}
export default function ProjectArt({id}:{id:string}) {
  return <div className={"art art-"+id} aria-hidden="true"><svg viewBox="0 0 500 170" fill="none" preserveAspectRatio="xMidYMid slice">
    {id==="tapsynk" && <>
      <g stroke="currentColor" opacity=".18"><circle cx="282" cy="91" r="56"/><circle cx="282" cy="91" r="82"/><circle cx="282" cy="91" r="106"/><path d="M35 90h425M282 0v170"/></g>
      <g transform="translate(180 41) rotate(-11 87 47)"><rect x="17" y="12" width="173" height="92" rx="9" fill="#15232a" stroke="#407873"/><rect width="173" height="92" rx="9" fill="#192a31" stroke="#8aebd8"/><path d="m27 18 10 6v12l-10 6-10-6V24l10-6Z M17 24l10 6 10-6m-10 6v12" stroke="#9af2dc"/><text x="47" y="34" fill="#f2f8f7" fontSize="15" fontFamily="system-ui" fontWeight="600">TapSynk</text><path d="M17 71h61m-61 7h39" stroke="#80b5b4"/><path d="M150 26q6 5 0 10m5-14q10 9 0 18" stroke="#9af2dc"/></g>
    </>}
    {id==="astromesh" && <>
      <g stroke="currentColor"><ellipse cx="254" cy="85" rx="153" ry="46" transform="rotate(-20 254 85)" opacity=".53"/><ellipse cx="254" cy="85" rx="135" ry="51" transform="rotate(23 254 85)" opacity=".55"/><ellipse cx="254" cy="85" rx="104" ry="70" opacity=".2"/><circle cx="253" cy="85" r="48" fill="#141a22"/><ellipse cx="253" cy="85" rx="48" ry="17" opacity=".41"/><ellipse cx="253" cy="85" rx="24" ry="48" opacity=".41"/><path d="M205 85h96m-48-48v96" opacity=".28"/><circle cx="370" cy="34" r="5" fill="#f7b66b"/><circle cx="139" cy="111" r="4" fill="#9faec6"/><path d="M375 34h37v-12h18m-290 89h-39v18H77" opacity=".75"/></g>
    </>}
    {id==="navigation" && <>
      <g stroke="currentColor" opacity=".45"><path d="M110 148 215 25h73l109 123z"/><path d="m142 112 215 0m-191-28h163m-139-28h114M195 148l43-123m72 123-46-123"/><rect x="209" y="66" width="34" height="24"/><rect x="271" y="93" width="58" height="39"/><rect x="184" y="105" width="19" height="24"/></g><path d="M250 145v-40l8-27V48" stroke="#a9eee0" strokeWidth="2" strokeDasharray="5 4"/><circle cx="258" cy="48" r="5" fill="#a9eee0"/><path d="M66 60h67m-67 8h37m269 48h60m-32 8h32" stroke="currentColor" opacity=".55"/>
    </>}
    {id==="edith" && <>
      <g stroke="currentColor"><rect x="119" y="32" width="252" height="110" rx="7" fill="#191d28"/><path d="M119 56h252" opacity=".5"/><circle cx="134" cy="44" r="2"/><circle cx="143" cy="44" r="2"/><circle cx="152" cy="44" r="2"/><path d="m139 70 7 6-7 6m12-1h11m-23 18h130m-130 11h151m-151 11h87" opacity=".72"/><rect x="307" y="75" width="40" height="44" rx="3" opacity=".55"/><path d="M307 88h40m-40 12h40m-40 11h40" opacity=".5"/></g>
    </>}
  </svg></div>;
}
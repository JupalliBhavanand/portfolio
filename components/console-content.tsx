"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Box, Waves } from "lucide-react";
import { education, hackathons, person, projects, roles } from "@/lib/content";
import SystemGraph from "./system-graph";

const CardScene = dynamic(() => import("./card-scene"), { ssr: false });
type Project = typeof projects[number];
type Role = typeof roles[number];
export type ConsoleDetail =
  | { kind: "project"; project: Project }
  | { kind: "role"; role: Role }
  | { kind: "background" }
  | { kind: "graph" }
  | { kind: "simulator" };

export function detailTitle(detail: ConsoleDetail) {
  switch (detail.kind) {
    case "project": return detail.project.title;
    case "role": return detail.role.company;
    case "background": return "Education & hackathons";
    case "graph": return "Systems graph";
    case "simulator": return "NFC simulator";
  }
}

function ScreenOption({ title, description, onClick }: { title: string; description?: string; onClick: () => void }) {
  return <button type="button" onClick={onClick}>
    <span><strong>{title}</strong>{description && <span>{description}</span>}</span><ArrowRight size={18} aria-hidden="true"/>
  </button>;
}

export function CartridgeContent({ id, show, openAgent }: {
  id: "work" | "research" | "career" | "demo" | "contact";
  show: (detail: ConsoleDetail) => void;
  openAgent: () => void;
}) {
  switch (id) {
    case "work":
      return <div className="screen-projects">
        {projects.map(project => <ScreenOption key={project.id} title={project.title} description={project.intro} onClick={() => show({ kind: "project", project })}/>)}
      </div>;
    case "research":
      return <>
        <p>{education}</p>
        <p>{projects[2].intro}</p>
        <div className="screen-projects">
          <ScreenOption title="Navigation research" onClick={() => show({ kind: "project", project: projects[2] })}/>
          <ScreenOption title="Education & hackathons" onClick={() => show({ kind: "background" })}/>
          <ScreenOption title="Systems graph" onClick={() => show({ kind: "graph" })}/>
        </div>
      </>;
    case "career":
      return <>
        <div className="screen-projects">
          {roles.map(role => <ScreenOption key={role.company} title={role.company} description={role.role} onClick={() => show({ kind: "role", role })}/>)}
        </div>
        <p>{hackathons}</p>
      </>;
    case "demo":
      return <>
        <p>{projects[0].detail}</p>
        <p className="screen-proof">{projects[0].proof}</p>
        <div className="screen-links">
          <button onClick={() => show({ kind: "simulator" })}>Try the NFC simulator <ArrowRight size={16}/></button>
          <button onClick={openAgent}>Ask my agent <ArrowRight size={16}/></button>
          <a href={projects[0].href} target="_blank" rel="noreferrer">Visit TapSynk <ArrowUpRight size={16}/></a>
        </div>
      </>;
    case "contact":
      return <>
        <p>San Francisco Bay Area</p>
        <a className="screen-email" href={"mailto:" + person.email}>{person.email}</a>
        <div className="screen-links">
          <a href={person.resume} download>Download resume <ArrowDownToLine size={16}/></a>
          <a href={person.github}>GitHub <ArrowUpRight size={16}/></a>
          <a href={person.linkedin}>LinkedIn <ArrowUpRight size={16}/></a>
          <a href={person.meeting}>Schedule a chat <ArrowUpRight size={16}/></a>
        </div>
      </>;
  }
}

export function DetailContent({ detail, show, openAgent }: { detail: ConsoleDetail; show: (detail: ConsoleDetail) => void; openAgent: () => void }) {
  switch (detail.kind) {
    case "project": {
      const { project } = detail;
      return <>
        <p>{project.detail}</p>
        <p className="screen-proof">{project.proof}</p>
        <h2>Architecture</h2>
        <ol className="screen-flow">{project.flow.map(step => <li key={step}>{step}</li>)}</ol>
        <p>{project.decision}</p>
        <TechList items={project.stack}/>
        <div className="screen-links">
          {project.href && <a href={project.href} target="_blank" rel="noreferrer">Live product <ArrowUpRight size={16}/></a>}
          {project.source && <a href={project.source} target="_blank" rel="noreferrer">Source <ArrowUpRight size={16}/></a>}
        </div>
      </>;
    }
    case "role":
      return <>
        <p>{detail.role.role}</p>
        <h2>{detail.role.focus}</h2>
        <ul className="screen-bullets">{detail.role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
        <TechList items={detail.role.tools}/>
      </>;
    case "background":
      return <><h2>Education</h2><p>{education}</p><h2>Hackathons</h2><p>{hackathons}</p></>;
    case "graph":
      return <SystemGraph embedded reveal={id => {
        const project = projects.find(item => item.id === id);
        if (project) show({ kind: "project", project });
        const role = roles.find(item => item.id === id);
        if (role) show({ kind: "role", role });
      }}/>;
    case "simulator":
      return <NfcSimulator openAgent={openAgent}/>;
  }
}

function TechList({ items }: { items: readonly string[] }) {
  return <ul className="screen-tech" aria-label="Tools">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function NfcSimulator({ openAgent }: { openAgent: () => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  const [ready, setReady] = useState(false);
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function update() {
      setReady(false);
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      if (!media.matches || (memory !== undefined && memory <= 4)) {
        setWebgl(false);
        return;
      }
      const context = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      context?.getExtension("WEBGL_lose_context")?.loseContext();
      setWebgl(Boolean(context));
    }
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return <>
    <p>Tap the virtual card to launch the portfolio agent.</p>
    <div className="screen-nfc" ref={stage}>
      {!ready && <div className="screen-nfc-card" aria-hidden="true"><Box size={23}/><strong>TapSynk</strong><span>BHAVANAND JUPALLI</span><Waves size={20}/></div>}
      {webgl && <div className="webgl-stage" aria-hidden="true"><CardScene stage={stage} onReady={() => setReady(true)} onUnavailable={() => { setReady(false); setWebgl(false); }}/></div>}
      <button className="stage-hit" aria-label="Tap NFC card to open the portfolio agent" onClick={() => { setTaps(count => count + 1); openAgent(); }}/>
    </div>
    <p className="screen-nfc-status" role="status">{taps ? "Tap read · " + taps : "Ready to scan"}</p>
  </>;
}
"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Box, Check, Command, Copy, Github, Linkedin, Mail, MapPin, Network, ScanLine, Sparkles, Waves } from "lucide-react";
import { education, hackathons, person, projects, roles } from "@/lib/content";
import ProjectArt from "./project-art";
import ResearchPlate from "./research-plate";

const CardScene = dynamic(() => import("./card-scene"), { ssr: false });
const Agent = dynamic(() => import("./agent"), { ssr: false });
const SystemGraph = dynamic(() => import("./system-graph"));

export default function Portfolio() {
  const [view, setView] = useState<"recruiter" | "graph">("recruiter");
  const [agent, setAgent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [webgl, setWebgl] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [taps, setTaps] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emailField = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  const scrollTarget = useRef<string | null>(null);

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAgent(open => !open);
      }
    }
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("keydown", keyboard);
      clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (view !== "recruiter" || !stage.current) return;
    const media = window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const stageElement = stage.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !media.matches) return;
      const context = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (context) {
        context.getExtension("WEBGL_lose_context")?.loseContext();
        setWebgl(true);
      }
      observer.disconnect();
    }, { rootMargin: "180px" });
    function updateScene() {
      observer.disconnect();
      if (media.matches && (memory === undefined || memory > 4)) {
        observer.observe(stageElement);
      } else {
        setSceneReady(false);
        setWebgl(false);
      }
    }
    updateScene();
    media.addEventListener("change", updateScene);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", updateScene);
    };
  }, [view]);

  useEffect(() => {
    if (view !== "recruiter" || !scrollTarget.current) return;
    const target = document.getElementById(scrollTarget.current);
    scrollTarget.current = null;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [view]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
    } catch {
      emailField.current?.focus();
      emailField.current?.select();
      if (!document.execCommand("copy")) { window.location.href = "mailto:" + person.email; return; }
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }

  function tap() {
    setTaps(value => value + 1);
    setAgent(true);
  }

  function openGraph() {
    setSceneReady(false);
    setWebgl(false);
    setView("graph");
    window.scrollTo(0, 0);
  }

  function reveal(id: string) {
    setExpanded(id);
    scrollTarget.current = id;
    setView("recruiter");
  }

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <div className="shell top-inner">
        <a className="brand" href="#main" onClick={() => setView("recruiter")}>
          <span className="brand-monogram" aria-hidden="true">B<span>J</span></span>
          <span>Bhavanand Jupalli</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          {view === "recruiter" ? <>
            <a href="#builds">Work</a>
            <a href="#experience">Experience</a>
            <button onClick={openGraph}>Systems graph</button>
          </> : <button onClick={() => setView("recruiter")}>Back to portfolio</button>}
        </nav>
        <a className="resume-link" href={person.resume} download><span>Resume</span><ArrowDownToLine size={15}/></a>
      </div>
    </header>

    <main id="main" className="shell">
      {view === "recruiter" ? <>
        <section className="hero" aria-labelledby="portfolio-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AI/ML ENGINEER & FOUNDER</div>
            <h1 id="portfolio-title">Bhavanand<br/><em>Jupalli.</em></h1>
            <p>Building low-latency AI agents, distributed ML systems, and products that connect the physical and digital worlds.</p>
            <div className="hero-actions">
              <a className="button primary" href="#builds">Explore my work <ArrowDown size={16}/></a>
              <button className="button secondary" onClick={() => setAgent(true)}><Sparkles size={16}/> Ask my agent</button>
            </div>
            <div className="hero-meta">
              <img src="/profile.jpg" width={36} height={36} alt=""/>
              <span><MapPin size={14}/> San Francisco Bay Area</span>
              <button onClick={copyEmail}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? "Email copied" : "Copy email"}</button>
            </div>
            <input className="copy-field" aria-hidden="true" tabIndex={-1} ref={emailField} value={person.email} readOnly/>
            <span className="sr-only" role="status">{copied ? "Email copied to clipboard" : ""}</span>
          </div>
          <ResearchPlate/>
        </section>

        <nav className="explore-index" aria-label="Explore portfolio">
          <a href="#builds"><Box size={19}/><span>Selected builds</span><ArrowUpRight size={16}/></a>
          <a href="#experience"><ScanLine size={19}/><span>Experience</span><ArrowUpRight size={16}/></a>
          <button onClick={openGraph}><Network size={19}/><span>Systems graph</span><ArrowUpRight size={16}/></button>
          <a href="#demo"><Waves size={19}/><span>TapSynk demo</span><ArrowUpRight size={16}/></a>
        </nav>

        <section id="builds" className="section">
          <div className="section-heading"><div><div className="eyebrow">PROJECTS & RESEARCH</div><h2>Selected builds</h2></div><a href={person.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={15}/></a></div>
          <div className="project-grid">{projects.map(project => <article id={project.id} tabIndex={-1} className={"project project-" + project.id} key={project.id}>
            <ProjectArt id={project.id}/>
            <div className="project-content">
              <div className="project-status"><span className="status-dot"/>{project.label}</div>
              <h3>{project.title}</h3><p>{project.intro}</p>
              <div className="proof">{project.proof}</div>
              <div className="tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
              <div className="project-links">
                <button aria-expanded={expanded === project.id} aria-controls={project.id + "-architecture"} onClick={() => setExpanded(expanded === project.id ? null : project.id)}><Network size={16}/> {expanded === project.id ? "Hide architecture" : "Explore architecture"} <ArrowRight size={14}/></button>
                {project.href && <a href={project.href} target="_blank" rel="noreferrer">Live product <ArrowUpRight size={14}/></a>}
                {project.source && <a href={project.source} target="_blank" rel="noreferrer">Source <ArrowUpRight size={14}/></a>}
              </div>
              <div className="architecture" id={project.id + "-architecture"} hidden={expanded !== project.id}>
                <p>{project.detail}</p><ol>{project.flow.map(step => <li key={step}>{step}</li>)}</ol><p>{project.decision}</p>
              </div>
            </div>
          </article>)}</div>
        </section>

        <section id="demo" className="section demo">
          <div className="demo-copy">
            <div className="eyebrow">TAPSYNK PRODUCT DEMO</div>
            <h2>From a tap to a conversation</h2>
            <p>Try the virtual NFC card to open my portfolio agent. Ask it about an engineering decision, a project, or my experience.</p>
            <a href={projects[0].href} target="_blank" rel="noreferrer">Visit TapSynk <ArrowUpRight size={16}/></a>
          </div>
          <div className="terminal">
            <div className="terminal-head"><span><Waves size={15}/> NFC SIMULATOR</span><span className="ready"><span className="status-dot"/>{taps ? "TAP READ" : "READY"}</span></div>
            <div className="terminal-stage" ref={stage}>
              <span className="stage-corner top-left"/><span className="stage-corner top-right"/><span className="stage-corner bottom-left"/><span className="stage-corner bottom-right"/>
              <span className="stage-label">TAPSYNK / VIRTUAL CARD</span><span className="card-axis">+</span>
              {!sceneReady && <div className="card-fallback" aria-hidden="true"><div className="card-heading"><Box size={22}/> TapSynk <Waves size={17}/></div><div><strong>Bhavanand Jupalli</strong><small>FOUNDER / AI ENGINEER</small></div><span className="card-chip"/></div>}
              {webgl && <div className="webgl-stage" aria-hidden="true"><CardScene stage={stage} onReady={() => setSceneReady(true)} onUnavailable={() => { setSceneReady(false); setWebgl(false); }}/></div>}
              <button className="stage-hit" aria-label="Tap NFC card to open Ask Nandu's Agent" onClick={tap}/>
              <span className="stage-count">TAPS {String(taps).padStart(2, "0")}</span>
            </div>
            <div className="terminal-foot"><button className="button tap" onClick={tap}><ScanLine size={16}/> Simulate a tap <ArrowRight size={15}/></button><button className="shortcut" onClick={() => setAgent(true)} aria-label="Open agent, Command or Control K"><Command size={13}/> K</button></div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading"><div><div className="eyebrow">CAREER</div><h2>Engineering experience</h2></div></div>
          <div className="timeline">{roles.map(role => <article key={role.company} id={role.id} tabIndex={-1}>
            <div><h3>{role.company}</h3><p>{role.role}</p></div>
            <div><h4>{role.focus}</h4><ul>{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul><div className="tags">{role.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>
          </article>)}</div>
        </section>

        <section className="section" id="background">
          <div className="section-heading"><div><h2>Education & hackathons</h2></div></div>
          <div className="background-grid">
            <article><h3>University of the Pacific</h3><p>{education.replace(" · University of the Pacific", "")}</p></article>
            <article><h3>4 hackathons in 4 months</h3><p>{hackathons.replace("Four hackathons in four months, including the ", "Built at the ")}</p></article>
          </div>
        </section>
      </> : <SystemGraph reveal={reveal}/>}
    </main>

    <footer className="shell footer">
      <div className="footer-identity"><div><strong>Bhavanand Jupalli</strong><span>San Francisco Bay Area</span></div></div>
      <div className="footer-links"><a href={person.meeting}><Mail size={16}/> Email</a><a href={person.github}><Github size={16}/> GitHub</a><a href={person.linkedin}><Linkedin size={16}/> LinkedIn</a></div>
    </footer>
    {agent && <Agent onClose={() => setAgent(false)}/>}
  </>;
}
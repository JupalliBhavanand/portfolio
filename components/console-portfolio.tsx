"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Box, BriefcaseBusiness, CircuitBoard, Gamepad2, Github, Linkedin, Mail, Power, Radio, Volume2, VolumeX, Waves } from "lucide-react";
import { person } from "@/lib/content";
import ConsoleArt from "./console-art";
import { CartridgeContent, DetailContent, detailTitle, type ConsoleDetail } from "./console-content";

const Agent = dynamic(() => import("./agent"), { ssr: false });

const cartridges = [
  { id: "work", name: "Selected builds", label: "PROJECTS", color: "lilac", icon: Box },
  { id: "research", name: "AI research", label: "RESEARCH", color: "mint", icon: CircuitBoard },
  { id: "career", name: "Experience", label: "CAREER", color: "amber", icon: BriefcaseBusiness },
  { id: "demo", name: "TapSynk demo", label: "PRODUCT", color: "blue", icon: Waves },
  { id: "contact", name: "Contact", label: "CONTACT", color: "rose", icon: Radio },
] as const;


export default function ConsolePortfolio() {
  const [powered, setPowered] = useState(true);
  const [muted, setMuted] = useState(true);
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [trail, setTrail] = useState<ConsoleDetail[]>([]);
  const [trayOpen, setTrayOpen] = useState(true);
  const [agent, setAgent] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const screenFrameRef = useRef<HTMLDivElement>(null);
  const item = cartridges[selected];
  const detail = trail.at(-1);
  const screenTitle = detail ? detailTitle(detail) : active === null ? "Portfolio menu" : cartridges[active].name;

  useEffect(() => () => { void audioRef.current?.close().catch(() => undefined); }, []);
  useEffect(() => { if (screenRef.current) screenRef.current.scrollTop = 0; }, [active, detail, powered]);

  const beep = useCallback((frequency: number, enabled = !muted) => {
    if (!enabled || typeof AudioContext === "undefined") return;
    try {
      const audio = audioRef.current ??= new AudioContext();
      if (audio.state === "suspended") void audio.resume().catch(() => undefined);
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      const now = audio.currentTime;
      tone.type = "triangle";
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(.085, now);
      volume.gain.exponentialRampToValueAtTime(.001, now + .095);
      tone.connect(volume).connect(audio.destination);
      tone.start(now);
      tone.stop(now + .10);
    } catch { /* Audio is optional when the browser blocks playback. */ }
  }, [muted]);

  const move = useCallback((step: number) => {
    if (!powered) return;
    beep(430);
    setTrail([]);
    setActive(null);
    setSelected(index => (index + step + cartridges.length) % cartridges.length);
  }, [beep, powered]);

  const load = useCallback((index = selected) => {
    if (!powered) return;
    beep(720);
    setTrail([]);
    setSelected(index);
    setActive(index);
  }, [beep, powered, selected]);

  const back = useCallback(() => {
    if (!powered || (active === null && !detail)) return;
    beep(320);
    if (detail) setTrail(previous => previous.slice(0, -1));
    else setActive(null);
    screenRef.current?.focus({ preventScroll: true });
  }, [active, beep, detail, powered]);

  function show(next: ConsoleDetail) {
    if (!powered) return;
    beep(720);
    setTrail(previous => [...previous, next]);
    screenRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAgent(open => !open);
        return;
      }
      if (agent || !powered || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable=true]")) return;
      const scrollWithinScreen = (detail || active !== null) && target instanceof Node && screenRef.current?.contains(target);
      if (scrollWithinScreen && (event.key === "ArrowUp" || event.key === "ArrowDown")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); move(-1); }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); move(1); }
      if (event.key.toLowerCase() === "a" || (event.key === "Enter" && !(target instanceof HTMLElement && target.closest("a, button")))) {
        event.preventDefault(); load();
      }
      if (event.key === "Escape" || event.key.toLowerCase() === "b") { event.preventDefault(); back(); }
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [active, agent, back, detail, load, move, powered]);

  function togglePower() {
    beep(powered ? 215 : 570);
    setPowered(on => !on);
    setTrail([]);
    setActive(null);
  }

  function toggleSound() {
    beep(570, muted);
    setMuted(value => !value);
  }

  const loaded = active === null ? null : cartridges[active];

  return <div className="console-page">
    <a className="skip" href="#console-main">Skip to console</a>
    <header className="console-header">
      <Link href="/" className="console-brand"><span aria-hidden="true"><Gamepad2 size={18}/></span><span>BHAVANAND JUPALLI</span></Link>
      <nav aria-label="Portfolio links">
        <button disabled={!powered} onClick={() => {
          setActive(null);
          setTrail([]);
          show({ kind: "graph" });
          screenFrameRef.current?.scrollIntoView({ block: "nearest" });
        }}>Systems graph</button>
        <a href={person.resume} download>Resume <ArrowDownToLine size={15}/></a>
      </nav>
    </header>

    <main id="console-main" className="console-main">
      <section aria-label="Portfolio game console" className="hardware">
        <div className="hardware-top">
          <span className="hardware-name"><Gamepad2 size={19}/> NANDU<span> / PORTFOLIO</span></span>
          <div className="hardware-switches">
            <button aria-label={muted ? "Enable sound" : "Mute sound"} aria-pressed={!muted} title={muted ? "Enable sound" : "Mute sound"} onClick={toggleSound}>{muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}</button>
            <button aria-label={powered ? "Turn console off" : "Turn console on"} aria-pressed={powered} title="Power" onClick={togglePower}><Power size={17}/></button>
          </div>
        </div>

        <div className="hardware-layout">
          <div className="controller controller-left">
            <div className="power-led"><i data-on={powered}/> POWER</div>
            <div className="dpad" aria-label="Directional pad">
              <button className="d-up" disabled={!powered} aria-label="Previous cartridge, up" onClick={() => move(-1)}><ArrowUp size={17}/></button>
              <button className="d-left" disabled={!powered} aria-label="Previous cartridge, left" onClick={() => move(-1)}><ArrowLeft size={17}/></button>
              <span className="d-center" aria-hidden="true"/>
              <button className="d-right" disabled={!powered} aria-label="Next cartridge, right" onClick={() => move(1)}><ArrowRight size={17}/></button>
              <button className="d-down" disabled={!powered} aria-label="Next cartridge, down" onClick={() => move(1)}><ArrowDown size={17}/></button>
            </div>
            <span className="controller-label">SELECT</span>
          </div>

          <div className="screen-frame" data-powered={powered} ref={screenFrameRef}>
            <div className="screen">
              {powered ? <>
                <div className="screen-top"><span><i/> {detail ? "PORTFOLIO DETAILS" : loaded ? loaded.label : "PORTFOLIO MENU"}</span><span>{String((loaded ? active! : selected) + 1).padStart(2,"0")} / {String(cartridges.length).padStart(2,"0")}</span></div>
                <div className="screen-body" ref={screenRef} tabIndex={0} aria-label={screenTitle}>
                  {detail || loaded ? <article className="screen-detail" key={screenTitle}>
                    {detail && <button className="screen-back" type="button" onClick={back}><ArrowLeft size={14}/> Back</button>}
                    <h1>{screenTitle}</h1>
                    {detail ? <DetailContent detail={detail} show={show} openAgent={() => setAgent(true)}/>
                      : loaded && <CartridgeContent id={loaded.id} show={show} openAgent={() => setAgent(true)}/>}
                  </article> : <div className="screen-home">
                    <div>
                      <p className="screen-role">AI/ML ENGINEER & FOUNDER</p>
                      <h1>Bhavanand<br/>Jupalli<span>.</span></h1>
                      <p>AI agents, distributed ML, and systems that connect the physical and digital worlds.</p>
                      <button className="screen-select" onClick={() => load()}><span aria-hidden="true">▶</span> Open {item.name}<ArrowRight size={15}/></button>
                    </div>
                    <ConsoleArt/>
                  </div>}
                </div>
                <div className="screen-bottom"><span>{detail ? "B  BACK" : loaded ? "B  BACK TO MENU" : "ARROWS  SELECT"}</span><span>A / ENTER  OPEN</span></div>
              </> : <div className="screen-off"><Power size={31}/><button onClick={togglePower}>Power on</button></div>}
            </div>
          </div>

          <div className="controller controller-right">
            <div className="action-pair" aria-label="Action buttons"><button className="round round-b" disabled={!powered || (active === null && !detail)} onClick={back} aria-label="B, back to menu">B</button><button className="round round-a" disabled={!powered} onClick={() => load()} aria-label="A, open selected cartridge">A</button></div>
            <span className="controller-label">BACK / OPEN</span>
            <div className="speaker" aria-hidden="true">{Array.from({length: 10}, (_, i) => <i key={i}/>)}</div>
          </div>
        </div>

        <div className="hardware-bottom">
          <span><Gamepad2 size={14}/> Arrow keys to select, Enter to open, Esc to go back</span>
          <button onClick={() => setAgent(true)}>Ask my agent <ArrowUpRight size={16}/></button>
        </div>
      </section>

      <section className="cartridge-drawer" aria-label="Cartridge tray">
        <button className="drawer-toggle" aria-expanded={trayOpen} aria-controls="cartridge-tray" onClick={() => setTrayOpen(open => !open)}><span>Cartridge tray</span><span>{trayOpen ? "Close tray" : "Open tray"} <ArrowDown size={15}/></span></button>
        <div id="cartridge-tray" className="cartridge-tray" hidden={!trayOpen}>
          {cartridges.map((cartridge, index) => <button data-color={cartridge.color} className="cartridge" key={cartridge.id} disabled={!powered} aria-pressed={active === index} data-selected={selected === index} onClick={() => { load(index); screenFrameRef.current?.scrollIntoView({ block: "nearest" }); }}>
            <span className="cartridge-label"><cartridge.icon size={22}/><strong>{cartridge.name}</strong><span>{cartridge.label}</span></span>
          </button>)}
        </div>
      </section>
      <div className="console-status sr-only" role="status">{powered ? (detail ? screenTitle + " opened" : loaded ? loaded.name + " cartridge loaded" : item.name + " selected") : "Console off"}</div>
    </main>

    <footer className="console-footer"><span>Bhavanand Jupalli · San Francisco Bay Area</span><nav aria-label="Contact links"><a href={person.github} aria-label="GitHub"><Github size={17}/></a><a href={person.linkedin} aria-label="LinkedIn"><Linkedin size={17}/></a><a href={"mailto:" + person.email} aria-label="Email"><Mail size={17}/></a></nav></footer>
    {agent && <Agent onClose={() => setAgent(false)}/>}
  </div>;
}
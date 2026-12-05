"use client";
import { useState } from "react";
import { ArrowRight, Box, Network } from "lucide-react";
import { domains, projects, roles } from "@/lib/content";

const nodes = [
  ...projects.map(p => ({id:p.id, label:p.title, kind:p.label, detail:p.detail})),
  ...roles.map(role => ({ id: role.id, label: role.company, kind: role.role, detail: role.bullets.join(" ") })),
];

export default function SystemGraph({reveal,embedded=false}:{reveal:(id:string)=>void;embedded?:boolean}) {
  const [domainId,setDomain] = useState<string>("inference");
  const [nodeId,setNode] = useState("astromesh");
  const domain=domains.find(item=>item.id===domainId)!;
  const node=nodes.find(item=>item.id===nodeId)!;
  const related: readonly string[]=domain.nodes;

  return <section className="graph-view">
    {!embedded && <><div className="eyebrow"><Network size={15}/> PROJECT RELATIONSHIPS</div>
    <h1>System Graph<span>.</span></h1></>}
    <p>Choose an engineering domain, then select a build or role to see how it connects.</p>
    <div className="graph-board">
      <svg className="graph-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        {domains.flatMap((item,i)=>nodes.map((target,j)=>{
          const links:readonly string[]=item.nodes;
          const active=item.id===domainId && links.includes(target.id);
          return links.includes(target.id) && <path key={item.id+target.id} d={`M 345 ${126+i*174} C 500 ${126+i*174}, 500 ${22 + (j + 0.5) * 552 / nodes.length}, 655 ${22 + (j + 0.5) * 552 / nodes.length}`} className={active?"edge active edge-"+item.color:"edge"}/>;
        }))}
      </svg>
      <div className="graph-domains">{domains.map(item=><button key={item.id} aria-pressed={domainId===item.id} onClick={()=>{setDomain(item.id);setNode(item.nodes[0]);}}><Network size={17}/>{item.label}</button>)}</div>
      <div className="graph-nodes" style={{gridTemplateRows: `repeat(${nodes.length}, 1fr)`}}>{nodes.map(item=><button key={item.id} aria-pressed={nodeId===item.id} className={related.includes(item.id)?"related":""} onClick={()=>{setNode(item.id);if(!related.includes(item.id))setDomain(domains.find(d=>(d.nodes as readonly string[]).includes(item.id))!.id);}}><Box size={17}/><span>{item.label}<small>{item.kind}</small></span></button>)}</div>
    </div>
    <article className="graph-detail" aria-live="polite"><div><div className="eyebrow">{node.kind}</div><h2>{node.label}</h2><p>{node.detail}</p></div><button className="button secondary" onClick={()=>reveal(node.id)}>{embedded ? "Open details" : "Open in Recruiter View"} <ArrowRight size={16}/></button></article>
  </section>;
}
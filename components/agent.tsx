"use client";
import { useEffect, useRef, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, ArrowUp, Sparkles, X } from "lucide-react";
import { actionLinks, answerLocally, prompts, type AgentAction, type AgentAnswer } from "@/lib/agent";
import { person } from "@/lib/content";

type Message = {text:string; role:"user"|"agent"; action?:AgentAction};

export default function Agent({onClose}:{onClose:()=>void}) {
  const reduced = useReducedMotion();
  const dialog=useRef<HTMLDialogElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const thread=useRef<HTMLDivElement>(null);
  const [value,setValue]=useState("");
  const [pending,setPending]=useState(false);
  const [messages,setMessages]=useState<Message[]>([]);
  const previous=useRef("");
  const request=useRef<AbortController|null>(null);
  useEffect(()=>{
    const modal=dialog.current;
    const trigger=document.activeElement as HTMLElement | null;
    modal?.showModal(); input.current?.focus();
    const overflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return ()=>{request.current?.abort(); modal?.close(); document.body.style.overflow=overflow;trigger?.focus();};
  },[]);
  useEffect(()=>{if(thread.current) thread.current.scrollTop=thread.current.scrollHeight;},[messages,pending]);

  async function send(text:string) {
    const question=text.trim();
    if(!question || request.current) return;
    const controller=new AbortController();
    request.current=controller;
    setMessages(old=>[...old,{text:question,role:"user"}]);setValue("");setPending(true);
    let result:AgentAnswer;
    const context=previous.current;
    try{
      const response=await fetch("/api/agent",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,context}),signal:controller.signal});
      if(!response.ok) throw new Error("Agent unavailable");
      result=await response.json();
    }catch{result=answerLocally(question,context);}
    finally{request.current=null;}
    if(controller.signal.aborted)return;
    previous.current=question;
    setMessages(old=>[...old,{text:result.answer,role:"agent",action:result.action}]);setPending(false);
    input.current?.focus();
  }

  return <dialog ref={dialog} className="agent" aria-labelledby="agent-title" onCancel={event=>{event.preventDefault();onClose();}} onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
    <LazyMotion features={domAnimation}><m.div className="agent-inner" initial={reduced ? false : {opacity:.7,x:12}} animate={{opacity:1,x:0}} transition={{duration:.18}}>
      <header><div className="agent-title"><span className="brand-icon"><Sparkles size={19}/></span><div><h2 id="agent-title">Ask Nandu’s Agent</h2><span>PORTFOLIO ASSISTANT</span></div></div><button className="icon-button" onClick={onClose} aria-label="Close agent"><X size={21}/></button></header>
      <div className="agent-thread" ref={thread} role="log" aria-label="Conversation">
        <div className="message message-agent">Ask me about Nandu’s builds, engineering decisions, or experience. You can also download his resume or email him to set up a chat.</div>
        {messages.map((message,i)=><div key={i} className={"message message-"+message.role}>
          {message.text}
          {message.action && <a className="inline-action" href={actionLinks[message.action].href} download={message.action==="resume"?true:undefined}>{actionLinks[message.action].label} <ArrowRight size={14}/></a>}
        </div>)}
        {pending && <div className="message message-agent" role="status">Looking through the portfolio…</div>}
      </div>
      <div className="agent-composer">
        <div className="prompt-chips">{prompts.map(prompt=><button disabled={pending} key={prompt} onClick={()=>void send(prompt)}>{prompt}</button>)}</div>
        <form onSubmit={event=>{event.preventDefault();void send(value);}}><input aria-label="Ask a question" placeholder="Ask about a system or role…" maxLength={500} ref={input} value={value} onChange={event=>setValue(event.target.value)}/><button className="button primary" disabled={pending||!value.trim()} aria-label="Send question"><ArrowUp size={20}/></button></form>
        <a href={person.resume} download><ArrowDownToLine size={15}/> Download resume PDF</a>
      </div>
    </m.div></LazyMotion>
  </dialog>;
}
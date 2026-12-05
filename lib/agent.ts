import { education, hackathons, person, projects, roles } from "./content";

export const prompts = ["Why hire Nandu for an Inference Engineer role?", "Walk me through his research at University of the Pacific", "How does TapSynk work?", "Schedule a 15-minute chat"];
export type AgentAction = "resume" | "meeting" | "product";
export type AgentAnswer = {answer:string; action?:AgentAction};
export const portfolioFacts = JSON.stringify({person,projects,roles,education,hackathons});

export function answerLocally(question:string, context=""):AgentAnswer {
  const q=question.toLowerCase();
  if (/schedule|book.*(chat|call|meet)|15.minute|contact|email/.test(q)) return {answer:"You can email Nandu to arrange a 15-minute conversation. Use the link below to open a draft with a subject and room to suggest a few times.",action:"meeting"};
  if (/resume|résumé|\bcv\b|download/.test(q)) return {answer:"Download Bhavanand’s resume for a single-column overview of his experience, selected projects, and technical skills.",action:"resume"};
  const subject = q+" "+(/^(why|how|what about|tell me more|go on|and|could you elaborate)\b/.test(q) && q.split(/\s+/).length<6 ? context.toLowerCase() : "");
  const project = projects.find(p => ({tapsynk:/tapsynk|nfc|voice agent|founder|lead capture/,astromesh:/astro|orbital|satellite debris|isaac|nemotron|crusoe/,navigation:/visually|blind|navigation|ultrasonic|yolo|unity|dqn|midas/,edith:/edith|ollama|qwen|pgvector|playwright|vector memory|self.host/}[p.id]).test(subject));
  if (project) return {answer:project.detail+"\n\n"+project.decision+"\n\nArchitecture: "+project.flow.join(" → ")+".", ...(project.id==="tapsynk"?{action:"product" as const}:{})};
  if (/research assistant|university of the pacific|work experience/.test(subject)) {
    const role = roles[0];
    return {answer: "Nandu worked as an " + role.role + " at " + role.company + ". " + role.bullets.join(" "), action:"resume"};
  }
  if (/hire|inference engineer|fit|strength/.test(q)) return {answer:"Nandu built multimodal perception for a Unity navigation prototype and developed local model workflows in Edith. As founder of TapSynk, he built a customer-facing product that connects NFC cards to conversational AI agents for lead capture and meeting booking.",action:"resume"};
  if (/gpa|education|master|university|degree/.test(subject)) return {answer:education+". His graduate research focused on sensor fusion and DQN-based navigation."};
  if (/hackathon|shack15|dream ai|award/.test(subject)) return {answer:hackathons+" AstroMesh is a featured hackathon build."};
  if (/projects|portfolio|architecture|builds|work|about/.test(q)) return {answer:"Featured builds include TapSynk for NFC-to-agent networking, AstroMesh for simulated orbital collision avoidance, Neuro-Mimetic Navigation for multimodal sensor fusion, and Edith for local agent workflows. Ask about any project for its architecture and design decisions."};
  return {answer:"I don’t have a grounded answer to that in Nandu’s portfolio. Try asking about TapSynk, navigation research, AstroMesh, or local agent infrastructure."};
}

export const actionLinks = {
  resume:{href:person.resume,label:"Download resume PDF"},
  meeting:{href:person.meeting,label:"Email Nandu to schedule"},
  product:{href:projects[0].href,label:"Open TapSynk"},
};

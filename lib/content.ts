export const person = {
  name: "Bhavanand Jupalli",
  email: "jupallibhavanand@gmail.com",
  github: "https://github.com/JupalliBhavanand",
  linkedin: "https://www.linkedin.com/in/bhavanandjupalli/",
  resume: "/Bhavanand_Jupalli_Resume.pdf",
  meeting: "mailto:jupallibhavanand@gmail.com?subject=15-minute%20intro&body=Hi%20Nandu%2C%0A%0AI%27d%20like%20to%20schedule%20a%2015-minute%20chat.%20Here%20are%20a%20few%20times%20that%20work%20for%20me%3A%0A",
};
export const projects = [
  {id:"tapsynk", title:"TapSynk", label:"LIVE PRODUCT", status:"live", domain:"product", intro:"An NFC smart card that opens an AI agent to qualify leads and book meetings.", detail:"TapSynk pairs physical NFC smart cards with website-trained voice and chat agents. I built the product as founder and full-stack AI engineer, connecting in-person introductions to lead capture and meeting booking.", decision:"NFC gives people a fast starting point at in-person events. Grounding the conversation in each business’s website gives the agent product context for qualification and follow-up.", proof:"33+ early users · 10 paying subscribers · 2 paying B2B beta teams", stack:["Next.js","React Three Fiber","FastAPI","Supabase","Stripe","Gemini voice & chat"], flow:["NFC tap","Digital profile","Website-trained agent","Lead capture / booking"], href:"https://www.tapsynk.com", source:"https://github.com/JupalliBhavanand/TapSynk"},
  {id:"astromesh", title:"AstroMesh", label:"HACKATHON BUILD", status:"prototype", domain:"inference", intro:"A multi-agent orbital collision-avoidance simulation with an independent verification step.", detail:"AstroMesh detects close approaches, proposes avoidance maneuvers and verifies them before applying them in simulation. A Three.js scene and an optional NVIDIA Isaac Sim viewer share the same telemetry feed.", decision:"A separate verification step gives the system a chance to review a proposed avoidance maneuver before it is applied in simulation.", proof:"16 simulated satellites · 64 debris objects · 8 test scenarios", stack:["NVIDIA Isaac Sim","NVIDIA Nemotron","Crusoe Managed Inference","Python"], flow:["Orbital simulation","Collision scenario","Maneuver proposal","Agent verification"], href:null, source:"https://github.com/JupalliBhavanand/Astromesh"},
  {id:"navigation", title:"Neuro-Mimetic Navigation", label:"MASTER’S RESEARCH", status:"research", domain:"vision", intro:"Cloud-edge navigation research for people who are blind or visually impaired.", detail:"Built a miniature autonomous navigation system that combines MiDaS depth estimation, YOLOv8 object detection, DeepLabV3 free-space segmentation and nine ultrasonic inputs with a DQN policy evaluated in Unity.", decision:"Camera models contribute depth, objects and traversable space. Ultrasonic inputs add short-range proximity information. The policy consumes those signals together.", proof:"9 ultrasonic inputs · 3 vision models · DQN control", stack:["Unity","Python","MiDaS","YOLOv8","DeepLabV3","DQN"], flow:["Camera + ultrasonic","Perception models","Fused state vector","DQN navigation policy"], href:null, source:null},
  {id:"edith", title:"Edith & Local Agents", label:"SELF-HOSTED TOOLS", status:"tools", domain:"product", intro:"A local job-tailoring agent and a CLI for inspecting vector memory.", detail:"Built self-hosted job-tailoring and outreach automation with local Qwen 2.5 inference and a command-line tool for inspecting pgvector-backed memory.", decision:"Local inference removes recurring model API charges for this workflow. A separate CLI makes stored embeddings and retrieval behavior easier to inspect.", proof:"Local model inference · Inspectable vector memory", stack:["Ollama","Qwen 2.5","MCP","Playwright","pgvector","Python"], flow:["Job description","Local Qwen model","Tool and memory layer","Tailored application"], href:null, source:null},
] as const;

export const roles = [
  {
    id: "university-of-the-pacific",
    company: "University of the Pacific",
    role: "AI Research Assistant",
    focus: "Autonomous navigation and multimodal perception",
    bullets: [
      "Built a miniature navigation prototype for people who are blind or visually impaired using Unity, Python, and a DQN policy.",
      "Fused nine ultrasonic inputs with YOLOv8 object detection, MiDaS depth estimation, and DeepLabV3 free-space segmentation.",
      "Integrated Unity camera and sensor data with Python over TCP and returned navigation actions to the simulated vehicle.",
    ],
    tools: ["Python", "Unity", "YOLOv8", "MiDaS", "DeepLabV3", "DQN", "TCP"],
  },
] as const;

export const domains = [
  {id:"inference", label:"Distributed ML & Inference", color:"cyan", nodes:["astromesh","edith"]},
  {id:"vision", label:"Autonomous Systems & Vision", color:"amber", nodes:["astromesh","navigation","university-of-the-pacific"]},
  {id:"product", label:"Full-Stack AI Products", color:"green", nodes:["tapsynk","edith"]},
] as const;
export const education = "M.S. in Computer Science · University of the Pacific · May 2026 · GPA 3.7/4.0";
export const hackathons = "Four hackathons in four months, including the Recursive Agents Hackathon at Shack15 and Dream AI Hackathon.";

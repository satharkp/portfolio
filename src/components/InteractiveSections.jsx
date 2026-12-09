import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

const perspectives = [
  {
    label: "Development",
    title: "I build for clients and learn through the work.",
    paragraphs: [
      "I’m a self-taught full-stack developer based in Kerala, currently taking on freelance web projects. I work with React, Node.js and MongoDB, and I’ve built everything from client websites to a QR ordering system that connects customers, kitchen staff and cashiers.",
      "When a project asks for something outside my usual toolkit, I start with a small experiment. WoodNest gave me a reason to work with Three.js and explore how scrolling could show a piece of furniture coming together."
    ]
  },
  {
    label: "Design",
    title: "I start with what someone came to do.",
    paragraphs: [
      "A diner scanning a QR code needs to get to the menu quickly. Someone looking at reclaimed furniture might want to slow down and see how the pieces fit together. Those two experiences call for different choices about layout, feedback and motion."
    ]
  },
  {
    label: "Marketing",
    title: "My background in digital marketing still shapes how I build.",
    paragraphs: [
      "It taught me to look at a page from the visitor’s side. I think about what brought someone there, what questions they might have, and what would make the next step clear.",
      "Some of my best starting points are a conversation with a client, a detail I notice on another site, or an example in the docs that makes me want to try something for myself."
    ]
  }
];
const stack = {
  Frontend:["JavaScript (ES6+)","React","Three.js","HTML5","CSS3","Tailwind CSS"],
  Backend:["Node.js","Express","REST APIs","JWT authentication"],
  "Database & tools":["MongoDB","Git","GitHub","Postman","VS Code"]
};

export function AboutSection() {
  const [index, setIndex] = useState(0);
  const { title, paragraphs } = perspectives[index];

  return (
    <section id="about" className="section split">
      <div>
        <h2>About me<span>.</span></h2>
        <div className="choices" aria-label="Choose a perspective" role="group">
          {perspectives.map(({ label }, i) => (
            <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="reading" aria-live="polite">
        <div key={index} className="turn">
          <p className="statement">{title}</p>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const [group,setGroup]=useState("Frontend");
  return <section id="skills" className="section split">
    <div><h2>Skills<span>.</span></h2><div className="choices" role="group" aria-label="Choose skill group">{Object.keys(stack).map(name=><button key={name} aria-pressed={name===group} onClick={()=>setGroup(name)}>{name}</button>)}</div></div>
    <div className="stack-panel" aria-live="polite">
      <div className="stack-lines" aria-hidden="true"><i/><i/><i/></div>
      <ul key={group} className="stack-grid">{stack[group].map((skill,i)=><li key={skill} style={{"--delay":i*45+"ms"}}>{skill}</li>)}</ul>
    </div>
  </section>;
}

export function ContactSection(){
  const [message,setMessage]=useState("");
  const email="satharkp292@gmail.com";
  async function copy(){
    try { await navigator.clipboard.writeText(email); setMessage("Email copied"); }
    catch {setMessage("Select the email address to copy it.");}
  }
  return <section id="contact" className="section contact-stage">
    <div className="postmark" aria-hidden="true"><i/><i/><i/><ArrowUpRight/></div>
    <h2>Get in touch<span>.</span></h2><p>Available for freelance projects, collaborations and full-time engineering roles.</p>
    <div className="email-row"><a className="email" href={'mailto:'+email}>{email} <ArrowUpRight size={22}/></a><button aria-label="Copy email address" onClick={copy}>{message==="Email copied"?<Check/>:<Copy/>}</button></div>
    <div role="status" className="copy-result">{message}</div>
    <div className="links"><a href="https://github.com/satharkp">GitHub ↗</a><a href="https://www.linkedin.com/in/abdul-sathar-k-p-132424228">LinkedIn ↗</a><a href="./Abdul_Sathar_KP.pdf">Résumé ↗</a></div>
  </section>;
}

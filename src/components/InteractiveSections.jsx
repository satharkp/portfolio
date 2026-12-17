import { useState, useEffect } from "react";
import {
  ArrowUpRight, Copy, Check, Braces, Atom, Box, CodeXml, Palette, Wind, Zap, MonitorSmartphone,
  Server, Route, Network, KeyRound, Database, GitBranch, Github, Send, Layers, ShieldCheck,
  Cable, Cloud, MapPin, Mail, PanelsTopLeft, Flame, CreditCard, Triangle, HardDrive, Terminal,
} from "lucide-react";
import Logo from "./Logo";
import portrait from "../assets/profile.png";

const perspectives = [
  {
    label: "Development",
    title: "I started in marketing. Now I build the sites.",
    paragraphs: [
      "At Moscow7 Sports Apparels, I ran social campaigns and tracked how people responded. In 2024, I started learning to build web applications at Brototype in Ernakulam, working with MongoDB, Express, React and Node.js.",
      "Since March 2025, I’ve worked as a freelance developer in Kerala. I build everything from product catalogues that clients can edit themselves to a restaurant system that keeps the kitchen and cashier in sync.",
    ],
  },
  {
    label: "Design",
    title: "Sometimes the best interface gets out of the way.",
    paragraphs: [
      "When someone scans a QR code at a restaurant, they want to order. The code already identifies the table, so the diner can go straight to choosing a meal. In the kitchen, the same order becomes a ticket for the staff.",
      "WoodNest needed a different pace. I used Three.js so visitors can slow down and see how reclaimed pallets fit together as they scroll.",
    ],
  },
  {
    label: "Marketing",
    title: "I still think about the next click.",
    paragraphs: [
      "Managing campaigns taught me to ask what a visitor needs before they get in touch. On a roofing site, that can mean browsing a product catalogue and making an enquiry. For a local IT business, a map and a WhatsApp link can be just as important.",
      "That’s why my client work often includes the tools behind the website, from Sanity Studio for updating products to EmailJS for handling enquiries.",
    ],
  },
];

const history = {
  Work: [
    ["Mar 2025 – Present", "Freelance Web Developer", "Self-employed", "I build and deploy client sites with React, Vite, Tailwind CSS and Vercel. Recent work includes a Sanity product catalogue for OxyFlo Roofing and customer enquiries for NetMagic Computers."],
    ["Jul 2022 – May 2023", "Digital Marketing Executive", "Moscow7 Sports Apparels", "I managed social media campaigns and analysed their performance."],
  ],
  Education: [
    ["Jan 2024 – Feb 2025", "MERN Stack Development", "Brototype · Ernakulam", "Self-learning program"],
    ["Jun 2021 – Nov 2021", "Diploma in Digital Marketing", "Spyrosys DM and Software Testing · Ernakulam"],
    ["2017 – 2019", "Computer Commerce", "VHSS Vallapuzha · Palakkad", "Higher Secondary Education · DHSE"],
  ],
};

const stack = {
  Frontend: [
    ["JavaScript (ES6+)", <Braces />], ["React.js", <Atom />], ["Three.js", <Box />],
    ["HTML5", <CodeXml />], ["CSS3", <Palette />], ["Tailwind CSS", <Wind />],
    ["Vite", <Zap />], ["Responsive design", <MonitorSmartphone />],
  ],
  Backend: [
    ["Node.js", <Server />], ["Express.js", <Route />], ["MongoDB", <Database />],
    ["REST APIs", <Network />], ["CRUD", <HardDrive />], ["Socket.IO", <Cable />],
    ["JWT", <KeyRound />], ["Role-based access", <ShieldCheck />],
  ],
  "CMS & tools": [
    ["Sanity CMS", <Layers />], ["Sanity Studio", <PanelsTopLeft />],
    ["Firebase", <Flame />], ["Cloudinary", <Cloud />], ["Git", <GitBranch />],
    ["GitHub", <Github />], ["Postman", <Send />], ["VS Code", <Terminal />],
  ],
  Integrations: [
    ["Vercel", <Triangle />], ["Render", <Server />], ["Razorpay (test)", <CreditCard />],
    ["EmailJS", <Mail />], ["Google Maps", <MapPin />], ["WhatsApp", <MonitorSmartphone />],
  ],
};

function Choices({ label, items, active, onSelect }) {
  return (
    <div className="choices" aria-label={label} role="group">
      {items.map(item => (
        <button key={item} aria-pressed={item === active} onClick={() => onSelect(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export function AboutSection() {
  const [topic, setTopic] = useState("Development");
  const { title, paragraphs } = perspectives.find(item => item.label === topic);

  return (
    <section id="about" className="section split">
      <div>
        <h2>About me<span>.</span></h2>
        <Choices label="Choose a perspective" items={perspectives.map(item => item.label)}
          active={topic} onSelect={setTopic} />
        <img className="headshot" loading="lazy" src={portrait} alt="Abdul Sathar KP" width="640" height="640" />
      </div>
      <div className="reading" aria-live="polite">
        <div key={topic} className="turn">
          <p className="statement">{title}</p>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const [tab, setTab] = useState("Work");
  return (
    <section id="experience" className="section split">
      <div>
        <h2>Experience<span>.</span></h2>
        <Choices label="Career or education" items={Object.keys(history)} active={tab} onSelect={setTab} />
      </div>
      <div aria-live="polite">
        <ol key={tab} className="timeline turn">
          {history[tab].map(([dates, role, place, detail]) => (
            <li key={role}>
              <span className="label">{dates}</span>
              <h3>{role}</h3>
              <strong>{place}</strong>
              {detail && <p>{detail}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const [group, setGroup] = useState("Frontend");
  return (
    <section id="skills" className="section split">
      <div>
        <h2>Skills<span>.</span></h2>
        <Choices label="Choose skill group" items={Object.keys(stack)} active={group} onSelect={setGroup} />
      </div>
      <div className="stack-panel" aria-live="polite">
        <ul key={group} className="stack-grid">
          {stack[group].map(([skill, icon], i) => (
            <li key={skill} style={{ "--delay": i * 35 + "ms" }}>
              {icon}{skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [message, setMessage] = useState("");
  const email = "satharkp292@gmail.com";

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timeout);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email address to copy it.");
    }
  }

  return (
    <section id="contact" className="section contact-stage">
      <div className="postmark" aria-hidden="true"><Logo stacked /></div>
      <h2>Let’s talk<span>.</span></h2>
      <p>Open to freelance projects and full-time development roles.</p>
      <div className="email-row">
        <a className="email" href={"mailto:" + email}>{email} <ArrowUpRight size={22} /></a>
        <button aria-label="Copy email address" onClick={copy}>
          {message === "Email copied" ? <Check /> : <Copy />}
        </button>
      </div>
      <div role="status" className="copy-result">{message}</div>
      <div className="links">
        <a href="https://github.com/satharkp">GitHub <ArrowUpRight size={16} /></a>
        <a href="https://www.linkedin.com/in/abdul-sathar-k-p-132424228">LinkedIn <ArrowUpRight size={16} /></a>
        <a href="./Abdul_Sathar_KP.pdf">My CV <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}

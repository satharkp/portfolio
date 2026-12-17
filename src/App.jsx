import useSmoothScroll from "./useSmoothScroll";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Download, Expand, Github,
  LayoutGrid, Linkedin, List, Mail, Globe2, CodeXml, Play,
} from "lucide-react";
import LogoOpening from "./components/LogoOpening";
import Header from "./components/Header";
import projects from "./data/projects";
import ProjectViewer from "./components/ProjectViewer";
import Portrait from "./components/Portrait";
import { AboutSection, SkillsSection, ContactSection, ExperienceSection } from "./components/InteractiveSections";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState(() => clock.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="location"><Globe2 size={16} /> Palakkad, India <time>{time} IST</time></span>;
}

function Intro({ openProject }) {
  return (
    <section id="top" className="hero">
      <div className="intro">
        <p className="role"><CodeXml aria-hidden="true" /> Full-stack JavaScript developer</p>
        <h1>Abdul <span>Sathar KP<i>.</i></span></h1>
        <p className="lede">
          I build real-time web apps and client websites with React, Node.js and MongoDB.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">View work <ArrowDown size={18} /></a>
          <a className="button resume" href="./Abdul_Sathar_KP.pdf" download>Download CV <Download size={17} /></a>
        </div>
      </div>
      <Portrait openProject={openProject} />
      <div className="info-strip">
        <p className="availability">Available for work</p>
        <LocalTime />
        <div className="socials">
          <a href="https://github.com/satharkp" aria-label="GitHub"><Github /><span>GitHub</span></a>
          <a href="https://www.linkedin.com/in/abdul-sathar-k-p-132424228" aria-label="LinkedIn"><Linkedin /><span>LinkedIn</span></a>
          <a href="mailto:satharkp292@gmail.com" aria-label="Email Abdul"><Mail /><span>Email</span></a>
        </div>
      </div>
    </section>
  );
}

function WorkEntry({ project, number, compact, open }) {
  const [selection, setSelection] = useState(0);
  const views = [{ label: "Overview", x: 50, y: 50, scale: 1 }, ...project.details];
  const view = views[compact ? 0 : selection];
  const [name] = project.title.split(" – ");
  const camera = {
    "--pan-x": (1 - view.scale) * view.x + "%",
    "--pan-y": (1 - view.scale) * view.y + "%",
    "--scale": view.scale,
    "--map-left": (1 - 1 / view.scale) * view.x + "%",
    "--map-top": (1 - 1 / view.scale) * view.y + "%",
    "--map-size": 100 / view.scale + "%",
  };

  return (
    <article className="entry" style={camera}>
      <button className={"preview mat mat-" + project.tone} onClick={() => open("screenshot")}
        aria-haspopup="dialog" aria-label={`Open ${name} preview`}>
        <span className="camera-window">
          <img src={project.img} alt={`${name}, ${view.label}`} loading="lazy" />
        </span>
        <span className="enlarge"><Expand size={16} /></span>
      </button>
      {!compact && (
        <div className="shot-strip">
          <div className="shot-options" role="group" aria-label={`Explore ${name} preview`}>
            {views.map((shot, i) => (
              <button key={shot.label} aria-pressed={selection === i}
                onClick={() => setSelection(i)}>{shot.label}</button>
            ))}
          </div>
          <span className="shot-map" aria-hidden="true"><i /></span>
        </div>
      )}
      <div className="project-heading">
        <p className="label"><span>{String(number).padStart(2, "0")}</span> / {project.badge}</p>
        <h3>
          <button className="title-link" onClick={() => open("walkthrough")} aria-haspopup="dialog">
            {name} <ArrowUpRight size={21} />
          </button>
        </h3>
      </div>
      <div className="summary">
        <p>{project.caption}</p>
        <div className="links">
          {project.demo && (
            <button className="try-demo" onClick={() => open("demo")} aria-haspopup="dialog">
              <Play size={14} fill="currentColor" /> Try demo
            </button>
          )}
          {project.live && <a href={project.live}>Live site <ArrowUpRight size={15} /></a>}
          {project.github && <a href={project.github}>Source code <ArrowUpRight size={15} /></a>}
          {!project.github && <button onClick={() => open("walkthrough")}>View walkthrough <ArrowUpRight size={15} /></button>}
        </div>
      </div>
    </article>
  );
}

function Work({ openProject }) {
  const [compact, setCompact] = useState(false);

  return (
    <section id="projects" className="section">
      <div className="work-heading">
        <h2>Selected work<sup>({String(projects.length).padStart(2, "0")})</sup></h2>
        <div className="choices" role="group" aria-label="Project layout">
          <button aria-label="Gallery" aria-pressed={!compact} onClick={() => setCompact(false)}>
            <LayoutGrid size={16} /><span>Gallery</span>
          </button>
          <button aria-label="Index" aria-pressed={compact} onClick={() => setCompact(true)}>
            <List size={17} /><span>Index</span>
          </button>
        </div>
      </div>
      <div className={compact ? "gallery index-view" : "gallery"}>
        {projects.map((project, index) => (
          <WorkEntry key={project.title} number={index + 1} project={project} compact={compact}
            open={mode => openProject(index, mode)} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  const [viewing, setViewing] = useState(null);
  const openProject = (index, mode) => setViewing({ index, mode });

  return (
    <>
      <LogoOpening />
      <Header />
      <main>
        <Intro openProject={openProject} />
        <Work openProject={openProject} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      {viewing && <ProjectViewer initialIndex={viewing.index} initialMode={viewing.mode}
        dismiss={() => setViewing(null)} />}
      <footer>
        © {new Date().getFullYear()} Abdul Sathar KP
        <a href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}

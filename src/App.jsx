import { ArrowDown, Expand } from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import projects from "./data/projects";
import ProjectViewer from "./components/ProjectViewer";
import Portrait from "./components/Portrait";
import Field from "./components/Field";
import { AboutSection, SkillsSection, ContactSection } from "./components/InteractiveSections";
import { useEffect, useState } from "react";

function WorkEntry({ project, compact, open }) {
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
      <button className={"preview mat mat-" + project.tone} onClick={open} aria-haspopup="dialog" aria-label={`Open ${name} preview`}>
        <span className="camera-window">
          <img src={project.img} alt={`${name}, ${view.label}`} loading="lazy" />
        </span>
        <span className="enlarge"><Expand size={16}/></span>
      </button>
      {!compact && <div className="shot-strip">
        <div className="shot-options" role="group" aria-label={`Explore ${name} screenshot`}>
          {views.map((shot, i) => <button key={shot.label} aria-pressed={selection === i} onClick={() => setSelection(i)}>{shot.label}</button>)}
        </div>
        <span className="shot-map" aria-hidden="true"><i/></span>
      </div>}
      <p className="label">{project.badge}</p>
      <h3><button className="title-link" onClick={open} aria-haspopup="dialog">{name}</button></h3>
      <p>{project.caption}</p>
      <div className="links"><a href={project.live}>Live site ↗</a><a href={project.github}>Source code ↗</a></div>
    </article>
  );
}

export default function App() {
  const [viewing,setViewing]=useState(null);
  const [compact,setCompact]=useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: 0.06});
    document.querySelectorAll(".split, .contact-stage").forEach(el => observer.observe(el));
    const regions = [...document.querySelectorAll("main > section")];
    const nav = [...document.querySelectorAll("nav a")];
    let frame = 0;
    function scrollFrame() {
      frame = 0;
      const max = Math.max(1,document.documentElement.scrollHeight-innerHeight);
      document.documentElement.style.setProperty("--read",Math.min(1,scrollY/max));
      const current = regions.filter(el=>el.getBoundingClientRect().top < innerHeight*.48).at(-1);
      nav.forEach(link=>{
        if(current?.id && link.hash==="#"+current.id) link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      });
    }
    function schedule(){if (!frame) frame=requestAnimationFrame(scrollFrame);}
    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    scrollFrame();
    window.addEventListener("scroll",schedule,{passive:true});
    return () => {observer.disconnect();size.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);};
  }, []);
  return (
    <>
      <div id="top"/><div className="reading-progress" aria-hidden="true"/><header><div className="mast">
        <a className="signature" href="#top">Abdul Sathar KP<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
        <ThemeToggle />
      </div></header>
      <a className="edge-signature" href="#top" aria-label="Abdul Sathar · Back to top" title="Back to top">
        <svg viewBox="0 0 94 82" aria-hidden="true"><use href="#as-glyph"/></svg>
        <span aria-hidden="true">↑</span>
      </a>
      <main>
        <section className="hero"><Field/>
          <div className="intro">
            <p className="label availability">Open to roles &amp; freelance projects</p>
            <h1><span className="line"><b>Full-stack</b></span><span className="line"><em>developer.</em></span></h1>
            <p className="lede">I’m Abdul Sathar KP, a developer in Kerala building web applications, interactive 3D experiences and websites for clients.</p>
            <div className="actions"><a className="button" href="#projects">Explore my work <ArrowDown size={16}/></a><a href="./Abdul_Sathar_KP.pdf" target="_blank" rel="noreferrer">Résumé ↗</a></div>
          </div>
          <Portrait />
        </section>
        <section id="projects" className="section">
          <div className="work-heading"><h2>Selected work<span>.</span></h2><div className="choices" role="group" aria-label="Project layout"><button aria-pressed={!compact} onClick={()=>setCompact(false)}>Gallery</button><button aria-pressed={compact} onClick={()=>setCompact(true)}>Index</button></div></div>
          <div className={compact ? "gallery index-view" : "gallery"}>{projects.map((project,index) => <WorkEntry key={project.title} project={project} compact={compact} open={()=>setViewing(index)}/>)}</div>
        </section>
        <AboutSection/>
        <SkillsSection/>
        <ContactSection/>
      </main>
      {viewing!==null && <ProjectViewer initialIndex={viewing} dismiss={()=>setViewing(null)}/>}
      <footer>© {new Date().getFullYear()} Abdul Sathar KP <a href="#top">Back to top ↑</a></footer>
    </>
  );
}

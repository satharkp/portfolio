import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import projects from "../data/projects";

export default function ProjectViewer({ initialIndex, dismiss }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const project = projects[index];
  const name = project.title.split(" – ")[0];

  useEffect(() => {
    const node = dialog.current;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      trigger?.focus({preventScroll:true});
    };
  }, []);

  function step(offset) {
    setIndex(current => (current + offset + projects.length) % projects.length);
  }

  return <dialog ref={dialog} className="project-viewer" aria-labelledby="viewer-title"
    onCancel={event=>{event.preventDefault();dismiss();}}
    onClick={event=>{if(event.target===event.currentTarget) dismiss();}}
    onKeyDown={event=>{
      if(event.key==="ArrowRight" || event.key==="ArrowLeft"){
        event.preventDefault();
        step(event.key==="ArrowRight" ? 1 : -1);
      }
    }}>
    <div className="viewer-sheet">
      <div className="viewer-bar">
        <span className="label">Selected work · {index+1} / {projects.length}</span>
        <div className="viewer-tools">
          <button onClick={()=>step(-1)} aria-label="Previous project"><ArrowLeft/></button>
          <button onClick={()=>step(1)} aria-label="Next project"><ArrowRight/></button>
          <button autoFocus onClick={dismiss} aria-label="Close preview"><X/></button>
        </div>
      </div>
      <div className="viewer-page" key={name}>
        <div className={'viewer-image mat mat-'+project.tone}><img src={project.img} alt={name+" website screenshot"}/></div>
        <div className="viewer-notes" aria-live="polite">
          <p className="label">{project.badge}</p>
          <h2 id="viewer-title">{name}</h2>
          <p>{project.description}</p>
          <small>{project.tech.join(" · ")}</small>
          <div className="links"><a href={project.live}>Live site ↗</a><a href={project.github}>Source code ↗</a></div>
        </div>
      </div>
    </div>
  </dialog>;
}

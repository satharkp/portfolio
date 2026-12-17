import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import projects from "../data/projects";
import OrderDemo from "./OrderDemo";

function ProjectWalkthrough({ steps, theme }) {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className="walkthrough" aria-label="Project walkthrough">
      <div className="walkthrough-selection" role="group" aria-label="Choose a step">
        {steps.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={"walkthrough-stage mat mat-" + theme}>
        <div className="walkthrough-track" aria-hidden="true">
          <i style={{ width: active / (steps.length - 1) * 100 + "%" }} />
          {steps.map(({ label }, index) => (
            <span key={label} className={index <= active ? "visited" : ""} />
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="walkthrough-copy" key={step.label}>
            <h3>{step.label}</h3>
            <p>{step.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProjectViewer({ initialIndex, initialMode, dismiss }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const [mode, setMode] = useState(initialMode);
  const project = projects[index];
  const name = project.title.split(" – ")[0];
  const nextIndex = (index + 1) % projects.length;
  const nextName = projects[nextIndex].title.split(" – ")[0];

  useEffect(() => {
    const node = dialog.current;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    dialog.current.scrollTop = 0;
  }, [index, mode]);

  function step(offset) {
    if (mode === "demo") setMode("walkthrough");
    setIndex((index + offset + projects.length) % projects.length);
  }

  return (
    <dialog
      ref={dialog}
      className="project-viewer"
      aria-labelledby="viewer-title"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="viewer-sheet">
        <div className="viewer-bar">
          <div className="choices viewer-modes" role="group" aria-label="Project view">
            <button aria-pressed={mode === "walkthrough"} onClick={() => setMode("walkthrough")}>Walkthrough</button>
            <button aria-pressed={mode === "screenshot"} onClick={() => setMode("screenshot")}>{project.illustration ? "Diagram" : "Screenshot"}</button>
            {project.demo && <button aria-pressed={mode === "demo"} onClick={() => setMode("demo")}>Demo</button>}
          </div>
          <div className="viewer-tools">
            <button onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft /></button>
            <button onClick={() => step(1)} aria-label="Next project"><ArrowRight /></button>
            <button autoFocus onClick={dismiss} aria-label="Close preview"><X /></button>
          </div>
        </div>
        <div className="viewer-page" key={name}>
          {mode === "demo" && project.demo === "ordering" && <OrderDemo />}
          {mode === "walkthrough" && (
            <ProjectWalkthrough steps={project.walkthrough} theme={project.tone} />
          )}
          {mode === "screenshot" && (
            <div className={"viewer-image mat mat-" + project.tone}>
              <img src={project.img} alt={project.illustration || name + " website screenshot"} />
            </div>
          )}
          <div className="viewer-notes">
            <p className="label">{project.badge}</p>
            <h2 id="viewer-title" aria-live="polite">{name}</h2>
            <p>{project.description}</p>
            <small>{project.tech.join(" · ")}</small>
            {(project.live || project.github) && (
              <div className="links">
                {project.live && <a href={project.live}>Live site ↗</a>}
                {project.github && <a href={project.github}>Source code ↗</a>}
              </div>
            )}
          </div>
        </div>
        <div className="viewer-next">
          <span className="label">{index + 1} of {projects.length} projects</span>
          <button className="title-link" onClick={() => step(1)}>
            Next <span>{nextName}</span> <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </dialog>
  );
}

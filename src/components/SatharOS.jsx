import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowLeft, BriefcaseBusiness, CodeXml, CornerDownLeft,
  Download, FolderOpen, Mail, Terminal, UserRound, X,
} from "lucide-react";
import projects from "../data/projects";

const commands = [
  {
    name: "whoami", icon: <UserRound />, title: "Abdul Sathar KP",
    text: "Full-stack JavaScript developer in Palakkad, India.",
    link: "#about", action: "About me",
  },
  {
    name: "skills", icon: <CodeXml />, title: "My stack",
    text: "React, Node.js, Express, MongoDB, Socket.IO and Sanity.",
    link: "#skills", action: "All skills",
  },
  { name: "projects", icon: <FolderOpen /> },
  {
    name: "experience", icon: <BriefcaseBusiness />, title: "Freelance developer",
    text: "Since March 2025. Previously in digital marketing.",
    link: "#experience", action: "Career timeline",
  },
  {
    name: "resume", icon: <Download />, title: "CV requested",
    text: "Abdul Sathar KP · PDF",
    link: "./Abdul_Sathar_KP.pdf", action: "Download again", download: true,
  },
  {
    name: "contact", icon: <Mail />, title: "Get in touch",
    text: "satharkp292@gmail.com",
    link: "#contact", action: "Contact links",
  },
];

export default function SatharOS({ close, openProject }) {
  const input = useRef(null);
  const panel = useRef(null);
  const last = useRef("");
  const [current, setCurrent] = useState(null);
  const [error, setError] = useState(false);

  // Leave the on-screen keyboard closed until a touch user taps the prompt.
  function focusTerminal() {
    const field = matchMedia("(pointer: fine)").matches ? input : panel;
    field.current.focus({ preventScroll: true });
  }
  useEffect(focusTerminal, []);

  function run(value) {
    const name = value.trim().toLowerCase().replace(/^[$>]\s*/, "");
    input.current.value = "";
    if (name === "exit") return close();
    const command = commands.find(item => item.name === name);
    setCurrent(command);
    setError(!command && !["", "help", "clear"].includes(name));
    if (command) last.current = name;
    if (command?.download) {
      const file = document.createElement("a");
      file.href = command.link;
      file.download = "";
      file.click();
    }
    focusTerminal();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (current || error) run("help");
      else close();
    } else if (event.target === input.current && event.key === "ArrowUp" && last.current) {
      event.preventDefault();
      input.current.value = last.current;
    }
  }

  return (
    <div className="terminal" role="region" aria-label="SatharOS portfolio terminal"
      tabIndex={-1} ref={panel} onKeyDown={onKeyDown}>
      <div className="terminal-bar">
        {current ? (
          <button className="os-back" aria-label="Back to commands" onClick={() => run("help")}>
            <ArrowLeft /> {current.name}
          </button>
        ) : (
          <span><Terminal /> SatharOS</span>
        )}
        <button className="os-close" aria-label="Close SatharOS" onClick={close}><X /></button>
      </div>
      <div className="os-view" aria-live="polite">
        {!current ? (
          <div className="os-grid">
            {commands.map(command => (
              <button key={command.name} onClick={() => run(command.name)}>
                {command.icon}{command.name}
              </button>
            ))}
          </div>
        ) : current.name === "projects" ? (
          <div className="os-grid project-list">
            {projects.map((project, index) => (
              <button key={project.title} onClick={() => openProject(index, "walkthrough")}
                aria-label={project.title} aria-haspopup="dialog">
                <small>0{index + 1}</small>{project.shortName || project.title.split(" – ")[0]}
              </button>
            ))}
          </div>
        ) : (
          <div className="os-result" key={current.name}>
            <strong>{current.title}</strong>
            <span>{current.text}</span>
            <a href={current.link} download={current.download}>
              {current.action}{current.download ? <Download /> : <ArrowDown />}
            </a>
          </div>
        )}
      </div>
      <form className="command-line" onSubmit={event => {
        event.preventDefault();
        run(input.current.value);
      }}>
        <span aria-hidden="true">$</span>
        <input type="text" aria-label="Type a command" placeholder={error ? "Unknown command" : "Type a command"}
          aria-invalid={error} ref={input} autoComplete="off" autoCorrect="off" maxLength={64}
          spellCheck={false} autoCapitalize="none" enterKeyHint="go" onInput={() => setError(false)} />
        <button aria-label="Run command"><CornerDownLeft /></button>
      </form>
    </div>
  );
}

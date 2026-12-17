import { useRef, useState } from "react";
import { Terminal } from "lucide-react";
import machine from "../assets/workstation.webp";
import portrait from "../assets/profile.png";
import SatharOS from "./SatharOS";
import "./workstation.css";

export default function Portrait({ openProject }) {
  const [running, setRunning] = useState(false);
  const boot = useRef(null);

  function shutdown() {
    setRunning(false);
    requestAnimationFrame(() => boot.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="workstation">
      <img className="machine" src={machine} alt="" width="1254" height="1254" fetchPriority="high" />
      <div className="glass">
        {running ? (
          <SatharOS close={shutdown} openProject={openProject} />
        ) : (
          <button className="boot" ref={boot} aria-label="Open SatharOS terminal" onClick={() => setRunning(true)}>
            <img src={portrait} alt="Abdul Sathar KP" width="640" height="640" />
            <span className="prompt"><Terminal /> Open SatharOS</span>
          </button>
        )}
      </div>
      <button className="power" onClick={running ? shutdown : () => setRunning(true)}
        aria-label={running ? "Return to portrait" : "Power on SatharOS"} />
    </div>
  );
}

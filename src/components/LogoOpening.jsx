import { useLayoutEffect, useRef, useState } from "react";
import Logo from "./Logo";
import "./logo-opening.css";

export default function LogoOpening() {
  const [visible, setVisible] = useState(() =>
    !window.scrollY && (!location.hash || location.hash === "#top") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const stage = useRef(null);

  useLayoutEffect(() => {
    if (!visible) return;
    const finish = () => setVisible(false);
    const layer = stage.current;
    const mark = layer.querySelector(".brand-mark");
    const target = document.querySelector(".signature .brand-mark");

    // Measure before the first frame so the last frame matches the real header.
    const box = target.getBoundingClientRect();
    layer.style.setProperty("--to-x", box.left + box.width / 2 - layer.clientWidth / 2 + "px");
    layer.style.setProperty("--to-y", box.top + box.height / 2 - layer.clientHeight / 2 + "px");
    layer.style.setProperty("--to-scale", box.width / mark.getBoundingClientRect().width);

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const events = ["keydown", "focusin", "wheel", "scroll", "resize", "hashchange"];
    for (const event of events) window.addEventListener(event, finish, { passive: true });
    motion.addEventListener("change", finish);
    const fallback = setTimeout(finish, 1900);
    return () => {
      clearTimeout(fallback);
      for (const event of events) window.removeEventListener(event, finish);
      motion.removeEventListener("change", finish);
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <div ref={stage} className="logo-opening" aria-hidden="true"
      onClick={() => setVisible(false)}
      onAnimationEnd={event => {
        if (event.animationName === "dock-logo") setVisible(false);
      }}>
      <div className="opening-mark"><Logo /></div>
    </div>
  );
}

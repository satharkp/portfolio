import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["projects", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const menu = useRef(null);
  const header = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main > section")];
    let frame;
    function update() {
      frame = null;
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const fraction = Math.min(1, Math.max(0, scrollY / max));
      const current = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * 0.36);
      // On tall screens, two different anchors can land at the same scroll limit.
      const target = sections.find(section => section.id === location.hash.slice(1));
      const atEnd = scrollY >= max - 1;
      const pinned = atEnd && target && target.getBoundingClientRect().top >= header.current.offsetHeight - 1;
      const section = atEnd ? (pinned ? target.id : "contact") : current?.id;
      setActive(section ?? "top");
      progress.current.style.transform = 'scaleX(' + fraction + ')';
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(update);
    }
    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header}>
      <div className="reading-progress" ref={progress} aria-hidden="true" />
      <div className="mast">
        <a className="signature" href="#top" aria-label="Abdul Sathar KP, back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <button className="menu-toggle circle" aria-label={open ? "Close menu" : "Open menu"}
          ref={menu} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav id="navigation" aria-label="Main navigation" className={open ? "open" : ""}>
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="tools">
          <ThemeToggle />
          <a className="talk button" href="#contact" aria-current={active === "contact" ? "location" : undefined}
            onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </header>
  );
}

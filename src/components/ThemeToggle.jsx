import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.querySelector('meta[name="theme-color"]').content = next ? "#191916" : "#f7f5ed";
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {
      // Theme changes still work with storage disabled.
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="theme-toggle circle"
    >
      {dark ? <Sun size={19} /> : <Moon size={18} />}
    </button>
  );
}

import { useEffect } from "react";

// Section links use native smooth scrolling and the header offset in index.css.
// Ease wheel deltas separately, leaving touch, zoom and keyboard input native.
export default function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = 0;
    let previous = 0;
    let position = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function animate(now) {
      frame = 0;
      // Yield if another control moved the page or a project dialog opened.
      if (Math.abs(window.scrollY - position) > 1 || document.body.style.overflow === "hidden") return;

      const elapsed = Math.max(1, now - previous);
      previous = now;
      const distance = target - position;
      const done = Math.abs(distance) < 0.5;
      position = done ? target : target - distance * Math.exp(-elapsed / 75);
      window.scrollTo({ top: position, behavior: "instant" });
      if (!done) frame = requestAnimationFrame(animate);
    }

    function wheel(event) {
      if (
        reduced.matches || event.defaultPrevented || !event.cancelable ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.body.style.overflow === "hidden"
      ) {
        stop();
        return;
      }

      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      const delta = event.deltaY * unit;
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      // A reversal should respond immediately, without fighting residual momentum.
      if (!frame || (target - position) * delta < 0) target = window.scrollY;
      target = Math.min(max, Math.max(0, target + delta));
      if (!frame) {
        position = window.scrollY;
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    const interrupts = ["pointerdown", "touchstart", "keydown", "focusin", "hashchange", "popstate", "resize"];
    window.addEventListener("wheel", wheel, { passive: false });
    for (const event of interrupts) window.addEventListener(event, stop, { passive: true });
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      for (const event of interrupts) window.removeEventListener(event, stop);
      reduced.removeEventListener("change", stop);
    };
  }, []);
}

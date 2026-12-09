import { useEffect, useRef } from "react";

// A continuous family of curves: pointer input bends the surface locally,
// while page position changes the twist across the full width.
export default function Field() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0, width = 0, height = 0, phase = 0, last = 0;
    let x = .7, y = .5, targetX = x, targetY = y;
    const paint = time => {
      frame = 0;
      if (!visible || document.hidden || !width || !height) return;
      if (!reduced.matches) phase += Math.min(40, time - (last || time)) * .00029;
      last = time;
      x += (targetX-x)*.075;
      y += (targetY-y)*.075;
      const travel = scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight);
      const twist = phase + travel * 5;
      ctx.clearRect(0,0,width,height);
      ctx.strokeStyle = document.documentElement.classList.contains("dark") ? "#cadc9f" : "#396f54";
      for (let line=0; line<32; line++) {
        const s = line/31;
        ctx.beginPath();
        for (let step=0; step<=66; step++) {
          const t=step/66;
          const spread = Math.cos(t*7+twist)*.27;
          const envelope = Math.sin(Math.PI*t);
          const bend = Math.exp(-((t-x)**2)*16)*(y-.5)*.62;
          const wave = Math.sin(t*6+twist)*.18 + Math.sin(t*12+s*3+twist)*.055;
          const py=height*(.5 + envelope*(wave + (s-.5)*spread*2 + bend));
          if (step===0) ctx.moveTo(0,py);
          else ctx.lineTo(t*width,py);
        }
        ctx.globalAlpha=.35+s*.42;
        ctx.stroke();
      }
      if (!reduced.matches) frame=requestAnimationFrame(paint);
    };
    const queue=()=>{if(!frame && !document.hidden) frame=requestAnimationFrame(paint);};
    function resize(){
      width=el.clientWidth; height=el.clientHeight;
      const ratio=Math.min(devicePixelRatio,1.5);
      el.width=Math.round(width*ratio); el.height=Math.round(height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      queue();
    }
    function move(e){ if(!reduced.matches){targetX=e.clientX/innerWidth;targetY=e.clientY/innerHeight;} }
    const observer=new ResizeObserver(resize);
    observer.observe(el);
    const visibility = new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible){last=0;queue();}
    });
    visibility.observe(el);
    const theme=new MutationObserver(queue);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    window.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("visibilitychange",queue);
    reduced.addEventListener("change",queue);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();theme.disconnect();window.removeEventListener("pointermove",move);document.removeEventListener("visibilitychange",queue);reduced.removeEventListener("change",queue);};
  },[]);
  return <canvas className="field" ref={ref} aria-hidden="true"/>;
}

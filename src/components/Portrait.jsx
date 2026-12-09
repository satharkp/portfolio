import { useEffect, useRef } from "react";
import portrait from "../assets/profile.png";

// Reconstruct the photograph in horizontal strips. Pointer movement bends
// nearby strips, then the image settles back into its original registration.
export default function Portrait() {
  const canvas = useRef(null);
  const photo = useRef(null);
  useEffect(() => {
    const surface = canvas.current;
    const image = photo.current;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, start = 0, visible = false, width = 0, height = 0;
    let pointerY = .5, strength = 0, target = 0;
    function schedule() {
      if (visible && !frame && image.naturalWidth) frame = requestAnimationFrame(draw);
    }
    function draw(time) {
      frame = 0;
      if (!width || !height) return;
      if (!start) start = time;
      const progress = reduced.matches ? 1 : Math.min(1, (time-start)/1450);
      strength += (target-strength)*.12;
      const scale = Math.max(width/image.naturalWidth,height/image.naturalHeight);
      const sw = width/scale, sh = height/scale;
      ctx.clearRect(0,0,width,height);
      for (let i=0; i<96; i++) {
        const y = i/96;
        const settle = Math.pow(1-Math.min(1,progress*1.5-y*.49 < 0 ? 0 : progress*1.5-y*.49),3);
        const lens = reduced.matches ? 0 : strength*Math.exp(-Math.pow((y-pointerY)*7,2));
        const dx = width*(settle*.55*Math.sin(i*.56)+lens*.09*Math.sin((y-pointerY)*20));
        ctx.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)/2+y*sh,sw,sh/96,dx,y*height,width,height/96+.7);
      }
      surface.style.opacity="1";
      if (progress<1 || Math.abs(target-strength)>.001) schedule();
    }
    function resize() {
      const rect=surface.getBoundingClientRect();
      const ratio=Math.min(devicePixelRatio,2);
      width=surface.width=Math.round(rect.width*ratio);
      height=surface.height=Math.round(rect.height*ratio);
      schedule();
    }
    function move(e) {
      if(e.pointerType==="touch" || reduced.matches) return;
      const rect=surface.getBoundingClientRect();
      pointerY=(e.clientY-rect.top)/rect.height;
      target=1; schedule();
    }
    function leave(){target=0; schedule();}
    const size=new ResizeObserver(resize);
    const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; if(visible) schedule();});
    size.observe(surface); view.observe(surface);
    image.addEventListener("load",schedule);
    surface.addEventListener("pointermove",move);
    surface.addEventListener("pointerleave",leave);
    reduced.addEventListener("change",leave);
    return ()=>{size.disconnect();view.disconnect();cancelAnimationFrame(frame);image.removeEventListener("load",schedule);surface.removeEventListener("pointermove",move);surface.removeEventListener("pointerleave",leave);reduced.removeEventListener("change",leave);};
  },[]);
  return <figure className="portrait"><div className="scan"><img ref={photo} src={portrait} alt="Abdul Sathar KP"/><canvas ref={canvas} aria-hidden="true"/></div><figcaption>Abdul Sathar KP <span>Kerala, India</span></figcaption></figure>;
}
